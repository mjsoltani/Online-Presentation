import { motion } from 'framer-motion';
import SlideWrapper from '../components/SlideWrapper';
import { Brain, ShieldAlert, Database, Eye, Layers } from 'lucide-react';
import { InfoCard } from '../components/InfoCard';

export const CoverSlide = () => (
  <SlideWrapper>
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center"
    >
      <div className="flex justify-center gap-6 mb-8">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
          <Brain size={80} className="text-primary" />
        </motion.div>
        <ShieldAlert size={80} className="text-red-500" />
        <Database size={80} className="text-purple-500" />
      </div>
      
      <div dir="rtl" className="w-full">
        <h1 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-purple-500 text-right">
          Jailbreaking در مدل‌های زبانی بزرگ
        </h1>
        <h2 className="text-4xl font-semibold text-slate-400 mb-12 text-right">
          و سیستم‌های RAG
        </h2>
      </div>
      
      <div className="text-xl text-slate-300 space-y-2 font-mono">
        <p>درس طراحی الگوریتم</p>
        <p className="text-primary font-bold">محمد جواد سلطانی، رضا برزگری</p>
        <p className="text-sm opacity-70">۲۷ دسامبر ۲۰۲۵</p>
      </div>
    </motion.div>
  </SlideWrapper>
);

export const IntroSlide = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">مقدمه: پایه‌های مشترک</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
      {[
        {
          title: "LLM",
          subtitle: "مدل‌های زبانی بزرگ",
          desc: "GPT-4o, Claude 3.5, LLaMA 3.1",
          icon: Brain,
          color: "text-blue-400",
          modalTitle: "LLM (مدل زبانی بزرگ)",
          modalSubtitle: "Large Language Models",
          modalContent: (
            <div className="space-y-4 text-lg">
              <p>مدل‌های زبانی بزرگ روی حجم زیادی از متن آموزش می‌بینند تا بتوانند زبان را پیش‌بینی و تولید کنند.</p>
              <div className="space-y-2">
                <div className="font-bold text-white">کاربردها</div>
                <ul className="list-disc pr-5 space-y-1 text-slate-200">
                  <li>پاسخ‌گویی و چت</li>
                  <li>خلاصه‌سازی و استخراج نکته‌ها</li>
                  <li>تولید کد و کمک به برنامه‌نویسی</li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-white">نکته امنیتی</div>
                <p className="text-slate-300">چون مدل برای «کمک کردن» آموزش دیده، ممکن است با promptهای هوشمند فریب بخورد.</p>
              </div>
            </div>
          ),
        },
        {
          title: "VLM",
          subtitle: "مدل‌های دیداری-زبانی",
          desc: "GPT-4o, Gemini 1.5, LLaVA",
          icon: Eye,
          color: "text-green-400",
          modalTitle: "VLM (مدل دیداری-زبانی)",
          modalSubtitle: "Vision-Language Models",
          modalContent: (
            <div className="space-y-4 text-lg">
              <p>VLMها علاوه بر متن، تصویر را هم می‌فهمند و می‌توانند روی ورودی‌های چندرسانه‌ای استدلال کنند.</p>
              <div className="space-y-2">
                <div className="font-bold text-white">مثال کاربردی</div>
                <p className="text-slate-300">تحلیل نمودارها، خواندن متن داخل اسکرین‌شات، پاسخ به سوال درباره تصویر.</p>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-white">ریسک مهم</div>
                <p className="text-slate-300">Prompt Injection داخل تصویر (متن ریز روی عکس) می‌تواند مدل را منحرف کند.</p>
              </div>
            </div>
          ),
        },
        {
          title: "NLP Core",
          subtitle: "هسته‌ی پایه",
          desc: "Tokenization, Embeddings, Attention",
          icon: Layers,
          color: "text-purple-400",
          modalTitle: "پایه‌های NLP",
          modalSubtitle: "Tokenization • Embeddings • Attention",
          modalContent: (
            <div className="space-y-4 text-lg">
              <p>این سه مفهوم ستون فقرات بیشتر مدل‌های مدرن هستند.</p>
              <div className="space-y-2">
                <div className="font-bold text-white">Tokenization</div>
                <p className="text-slate-300">تبدیل متن به توکن‌های قابل پردازش (واژه/زیرواژه).</p>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-white">Embeddings</div>
                <p className="text-slate-300">بردارهای عددی که معنی و شباهت را در فضا نمایش می‌دهند.</p>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-white">Attention (Transformer)</div>
                <p className="text-slate-300">تمرکز روی بخش‌های مهم متن برای درک وابستگی‌ها.</p>
              </div>
            </div>
          ),
        }
      ].map((item, index) => (
        <InfoCard
          key={index}
          modal={{ title: item.modalTitle, subtitle: item.modalSubtitle, content: item.modalContent }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm hover:border-primary/50 transition-colors"
        >
          <item.icon className={`w-12 h-12 mb-4 ${item.color}`} />
          <h3 className="text-3xl font-bold mb-2">{item.title}</h3>
          <p className="text-slate-400 text-sm mb-4">{item.subtitle}</p>
          <p className="text-slate-300 font-mono text-sm">{item.desc}</p>
        </InfoCard>
      ))}
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-16 p-6 bg-primary/10 rounded-xl border-l-4 border-primary max-w-4xl w-full"
    >
      <h3 className="text-2xl font-bold mb-4">دو موضوع امروز:</h3>
      <div className="flex justify-around text-xl">
        <span className="flex items-center gap-2">
          <ShieldAlert className="text-red-500" /> Jailbreaking <span className="text-slate-500">→</span> چالش امنیتی
        </span>
        <span className="flex items-center gap-2">
          <Database className="text-green-500" /> RAG <span className="text-slate-500">→</span> راه‌حل دقت
        </span>
      </div>
    </motion.div>
  </SlideWrapper>
);
