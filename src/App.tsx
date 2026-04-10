/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bolt, 
  BarChart3, 
  ShieldCheck, 
  ChevronDown, 
  Mail, 
  MapPin, 
  CheckCircle2,
  Menu,
  X,
  Loader2
} from 'lucide-react';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// --- Types ---

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-black">MONOLITH</div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {['Process', 'Insights', 'Case Studies'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-stone-500 hover:text-black transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-all active:scale-95">
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-black"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-stone-100 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {['Process', 'Insights', 'Case Studies'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-lg font-medium text-stone-600"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-black text-white w-full py-4 rounded-lg font-bold">
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 mb-8 text-[10px] font-bold tracking-[0.2em] text-stone-500 bg-stone-100 rounded-full uppercase"
        >
          Professional Excellence
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-black mb-10 leading-[1.1]"
        >
          고객의 페인포인트를<br />
          <span className="text-stone-400">해결하는</span><br />
          가장 완벽한 솔루션
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-stone-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed"
        >
          지금 바로 도입하고 업무 효율을 300% 높여보세요.<br className="hidden md:block" />
          데이터 기반의 정밀한 아키텍처로 비즈니스의 성장을 지원합니다.
        </motion.p>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-stone-100 rounded-full blur-[120px] -z-10 opacity-50" />
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Bolt className="text-black" size={24} />,
      title: "초고속 워크플로우",
      description: "복잡한 프로세스를 자동화하여 단 몇 번의 클릭만으로 모든 작업을 완료할 수 있는 최적의 환경을 제공합니다."
    },
    {
      icon: <BarChart3 className="text-black" size={24} />,
      title: "정밀한 데이터 분석",
      description: "실시간 대시보드를 통해 비즈니스 지표를 한눈에 파악하고, AI 기반의 인사이트로 더 나은 의사결정을 내리세요."
    },
    {
      icon: <ShieldCheck className="text-black" size={24} />,
      title: "엔터프라이즈급 보안",
      description: "금융권 수준의 암호화 기술과 24/7 모니터링으로 귀중한 기업 데이터를 안전하게 보호하며 신뢰를 쌓습니다."
    }
  ];

  return (
    <section id="insights" className="py-24 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-stone-100 mb-8 rounded-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-black mb-4">{feature.title}</h3>
              <p className="text-stone-500 leading-relaxed text-sm font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "솔루션 도입까지 얼마나 걸리나요?",
      a: "평균적으로 1주일 내외의 시스템 통합 기간이 소요됩니다. 전담 서포트 팀이 온보딩의 모든 과정을 가이드해 드리기 때문에 중단 없는 업무 전환이 가능합니다."
    },
    {
      q: "기존에 사용하던 툴과 연동이 가능한가요?",
      a: "네, Slack, Jira, Salesforce 등 50여 개 이상의 주요 비즈니스 툴과 API를 통한 네이티브 연동을 지원하고 있습니다."
    },
    {
      q: "무료 체험 기간이 제공되나요?",
      a: "모든 신규 기업 고객에게는 14일간의 전체 기능 무료 체험 기간을 제공합니다. 상담 신청을 통해 즉시 시작하실 수 있습니다."
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight mb-4">자주 묻는 질문</h2>
          <p className="text-stone-500 font-medium">궁금한 점이 있으신가요? 가장 자주 물어보시는 내용들을 정리했습니다.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-stone-100 rounded-2xl overflow-hidden bg-stone-50/50">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left font-bold text-black hover:bg-stone-50 transition-colors"
              >
                {faq.q}
                <ChevronDown 
                  className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={20} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-stone-500 text-sm leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFirestoreError = (err: unknown, operationType: OperationType, path: string | null) => {
    const errInfo: FirestoreErrorInfo = {
      error: err instanceof Error ? err.message : String(err),
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    setError("상담 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    throw new Error(JSON.stringify(errInfo));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      company: (formData.get('company') as string) || null,
      message: (formData.get('message') as string) || null,
      createdAt: serverTimestamp(),
      status: 'pending'
    };

    const path = 'consultations';
    try {
      await addDoc(collection(db, path), data);
      setSubmitted(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="py-24 px-6 bg-stone-100 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="lg:sticky lg:top-32">
          <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            함께 성장을 시작할<br />준비가 되셨나요?
          </h2>
          <p className="text-lg text-stone-500 mb-10 font-medium max-w-md">
            전문 컨설턴트가 귀사의 비즈니스 상황에 맞춘 최적의 도입 방안을 제안해 드립니다. 24시간 내에 답변 드리겠습니다.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Mail size={18} className="text-black" />
              </div>
              <span className="text-black font-bold">contact@monolith.authority</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <MapPin size={18} className="text-black" />
              </div>
              <span className="text-black font-bold">서울특별시 강남구 테헤란로 123, 모노빌딩 12층</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)]">
          {!submitted ? (
            <form 
              className="space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest uppercase text-stone-400">성함 (필수)</label>
                  <input name="name" required className="w-full px-5 py-4 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-black/5 focus:bg-white transition-all text-sm font-medium" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest uppercase text-stone-400">이메일 (필수)</label>
                  <input name="email" required className="w-full px-5 py-4 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-black/5 focus:bg-white transition-all text-sm font-medium" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest uppercase text-stone-400">회사명 (선택)</label>
                <input name="company" className="w-full px-5 py-4 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-black/5 focus:bg-white transition-all text-sm font-medium" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest uppercase text-stone-400">문의내용</label>
                <textarea name="message" rows={4} className="w-full px-5 py-4 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-black/5 focus:bg-white transition-all text-sm font-medium resize-none" />
              </div>
              
              {error && (
                <p className="text-red-500 text-xs font-bold">{error}</p>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-black text-white py-5 rounded-xl font-bold tracking-tight text-sm hover:opacity-90 transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    처리 중...
                  </>
                ) : (
                  '상담 신청하기'
                )}
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center"
            >
              <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-black mb-2">접수 완료</h3>
              <p className="text-stone-500 font-medium">성공적으로 접수되었습니다. 곧 연락드리겠습니다!</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-sm font-bold text-stone-400 hover:text-black transition-colors"
              >
                새로 작성하기
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <div className="text-2xl font-black tracking-tighter text-black mb-2">MONOLITH</div>
            <p className="text-stone-400 text-[10px] font-bold tracking-[0.3em] uppercase mb-6">The Monochromatic Authority</p>
            <p className="text-stone-400 text-xs font-medium">© 2024 Monolith Authority. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Security'].map((item) => (
              <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-black transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
