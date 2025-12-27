import { motion } from 'framer-motion';
import SlideWrapper from '../components/SlideWrapper';
import { Link2, AlertTriangle, MessageCircle } from 'lucide-react';
import { InfoCard } from '../components/InfoCard';

export const Connection = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">ارتباط Jailbreaking و RAG</h2>
    
    <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl gap-8">
      <InfoCard
        modal={{
          title: "سند مسموم",
          subtitle: "مسموم‌سازی پایگاه دانش",
          content: (
            <div className="space-y-3 text-lg">
              <p>اگر سندی مخرب وارد دیتابیس RAG شود، ممکن است در زمان بازیابی به مدل تزریق شود.</p>
              <p className="text-slate-300">این حمله می‌تواند مدل را از مسیر امن خارج کند (Indirect Jailbreak).</p>
            </div>
          ),
        }}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-slate-800 p-8 rounded-2xl border border-red-500/50 w-full md:w-1/3 text-center"
      >
        <div className="text-6xl mb-4">📄</div>
        <h3 className="text-2xl font-bold text-red-400">سند مسموم</h3>
        <p className="text-slate-400 mt-2">سند حاوی دستور مخرب</p>
      </InfoCard>

      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="h-2 bg-gradient-to-r from-red-500 to-purple-500 relative flex-1 hidden md:block"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 p-2 rounded-full border border-slate-700">
          <Link2 className="text-slate-400" />
        </div>
      </motion.div>

      <InfoCard
        modal={{
          title: "مدل Jailbreak‌شده",
          subtitle: "وقتی مدل منحرف می‌شود",
          content: (
            <div className="space-y-3 text-lg">
              <p>مدل پس از دریافت سند/زمینه مخرب، ممکن است سیاست‌ها را دور بزند یا خروجی unsafe بدهد.</p>
              <p className="text-slate-300">دفاع: فیلتر retrieval، sandbox، و اعتبارسنجی اسناد.</p>
            </div>
          ),
        }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="bg-slate-800 p-8 rounded-2xl border border-purple-500/50 w-full md:w-1/3 text-center"
      >
        <div className="text-6xl mb-4">🤖</div>
        <h3 className="text-2xl font-bold text-purple-400">مدل Jailbreak‌شده</h3>
        <p className="text-slate-400 mt-2">اجرای دستور مخرب</p>
      </InfoCard>
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="mt-16 bg-red-900/20 border border-red-500 p-6 rounded-xl max-w-3xl"
    >
      <h3 className="text-2xl font-bold text-red-400 mb-2 flex items-center gap-2">
        <AlertTriangle /> حمله PANDORA
      </h3>
      <p className="text-xl">
        وقتی Query کاربر مرتبط باشد ← سند مسموم Retrieve می‌شود ← مدل Jailbreak می‌شود.
        <br />
        <span className="text-sm opacity-70 mt-2 block">چیزی که برای دقت ساخته شده، می‌تواند برای حمله استفاده شود.</span>
      </p>
    </motion.div>
  </SlideWrapper>
);

export const Conclusion = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">نتیجه‌گیری</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl border-t-4 border-red-500"
      >
        <h3 className="text-2xl font-bold mb-4">جیل‌بریک (Jailbreaking)</h3>
        <p className="text-slate-400">تهدید مداوم → نیاز به دفاع‌های Adaptive و پویا دارد.</p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-slate-800 p-6 rounded-xl border-t-4 border-green-500"
      >
        <h3 className="text-2xl font-bold mb-4">RAG</h3>
        <p className="text-slate-400">انقلاب در دقت و کاربرد واقعی AI در صنعت.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-slate-800 p-6 rounded-xl border-t-4 border-blue-500"
      >
        <h3 className="text-2xl font-bold mb-4">آینده</h3>
        <ul className="list-disc list-inside text-slate-400 space-y-2">
          <li>Guardrails هوشمند</li>
          <li>Retrieval امن</li>
          <li>مدل‌های Robust</li>
        </ul>
      </motion.div>
    </div>

    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="text-3xl font-bold text-center p-8 bg-slate-800/50 rounded-2xl border border-primary/30"
    >
      سوال بزرگ:
      <br />
      <span className="text-primary mt-2 block">چطور تعادل بین "مفید بودن" و "امنیت" را حفظ کنیم؟</span>
    </motion.div>
  </SlideWrapper>
);

export const EndSlide = () => (
  <SlideWrapper>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center"
    >
      <h2 className="text-6xl font-bold mb-8 text-primary">ممنون از توجهتون!</h2>
      <div className="flex justify-center items-center gap-4 text-4xl text-slate-300">
        <MessageCircle size={48} />
        <span>سوالات؟</span>
      </div>
      
      <div className="mt-16 opacity-50 text-sm font-mono">
        طراحی‌شده با Trae AI
      </div>
    </motion.div>
  </SlideWrapper>
);
