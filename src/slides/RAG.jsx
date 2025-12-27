import { motion } from 'framer-motion';
import SlideWrapper from '../components/SlideWrapper';
import { Database, ArrowRight, BrainCircuit, Search, FileText, Layers, Network, Bot, Cpu, Image } from 'lucide-react';
import { InfoCard } from '../components/InfoCard';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const RAGDef = () => (
  <SlideWrapper>
    <div className="flex flex-col items-center text-center">
      <h2 className="text-6xl font-bold mb-16 text-primary">تولید تقویت‌شده با بازیابی (RAG)</h2>
      
      <div className="flex items-center gap-8 mb-16">
        <InfoCard
          modal={{
            title: "بازیابی (Retrieval)",
            subtitle: "جستجو در پایگاه دانش خارجی",
            content: (
              <div className="space-y-3 text-lg">
                <p>در مرحله Retrieval، سوال کاربر به embedding تبدیل می‌شود و در vector DB جستجو می‌کنیم.</p>
                <p className="text-slate-300">خروجی این مرحله چند سند/قطعه متن مرتبط است که به مدل داده می‌شود.</p>
              </div>
            ),
          }}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-slate-800 p-8 rounded-2xl border-2 border-blue-500"
        >
          <Search size={64} className="text-blue-400 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold">بازیابی</h3>
          <p className="text-slate-400">جستجو در دانش خارجی</p>
        </InfoCard>
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <ArrowRight size={48} className="text-slate-500" />
        </motion.div>

        <InfoCard
          modal={{
            title: "تولید (Generation)",
            subtitle: "تولید پاسخ توسط LLM",
            content: (
              <div className="space-y-3 text-lg">
                <p>در مرحله Generation، مدل با استفاده از اسناد بازیابی‌شده پاسخ را تولید می‌کند.</p>
                <p className="text-slate-300">هدف این است که پاسخ «grounded» باشد و کمتر hallucinate کند.</p>
              </div>
            ),
          }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-slate-800 p-8 rounded-2xl border-2 border-purple-500"
        >
          <BrainCircuit size={64} className="text-purple-400 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold">تولید</h3>
          <p className="text-slate-400">تولید پاسخ توسط LLM</p>
        </InfoCard>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-slate-800/50 p-6 rounded-xl max-w-2xl"
      >
        <p className="text-xl mb-2 text-red-300">مشکل LLMها: توهم (Hallucination) + دانش قدیمی</p>
        <p className="text-2xl font-bold text-green-400">راه‌حل: RAG → پاسخ Grounded و به‌روز</p>
      </motion.div>
    </div>
  </SlideWrapper>
);

export const RAGWorkflow = () => (
  <SlideWrapper>
    <h2 className="text-4xl font-bold mb-12 text-primary">مراحل کار RAG</h2>
    
      <div className="flex flex-col gap-6 w-full max-w-4xl">
      {[
        { step: 1, text: "Query کاربر → تبدیل به Embedding", icon: Search },
        { step: 2, text: "جستجو در Vector Database (FAISS, Pinecone)", icon: Database },
        { step: 3, text: "بازیابی اسناد مرتبط (Relevant Docs)", icon: FileText },
        { step: 4, text: "Augment کردن Prompt با اسناد", icon: Layers },
        { step: 5, text: "تولید پاسخ نهایی توسط LLM", icon: BrainCircuit },
      ].map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.4 }}
          className="flex items-center gap-6 bg-slate-800 p-4 rounded-xl border border-slate-700 relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-primary to-purple-600" />
          <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-xl shrink-0">
            {s.step}
          </div>
          <s.icon className="text-slate-400" />
          <span className="text-xl font-medium">{s.text}</span>
        </motion.div>
      ))}
    </div>
  </SlideWrapper>
);

export const RAGAdvances = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">پیشرفت‌های RAG در ۲۰۲۵</h2>
    
    <div className="grid grid-cols-2 gap-8 w-full max-w-5xl">
      {[
        {
          title: "Adaptive RAG",
          desc: "فقط وقتی لازم است Retrieve کن (صرفه‌جویی در هزینه)",
          icon: Layers,
          modal: {
            title: "Adaptive RAG",
            subtitle: "Retrieve فقط وقتی لازم است",
            content: (
              <div className="space-y-3 text-lg">
                <p>سیستم تشخیص می‌دهد آیا سوال نیاز به جستجو دارد یا مدل بدون retrieve هم می‌تواند پاسخ دهد.</p>
                <p className="text-slate-300">نتیجه: کاهش هزینه و latency.</p>
              </div>
            ),
          },
        },
        {
          title: "Graph-RAG",
          desc: "استفاده از Knowledge Graph برای درک روابط پیچیده",
          icon: Network,
          modal: {
            title: "Graph-RAG",
            subtitle: "ترکیب گراف دانش با RAG",
            content: (
              <div className="space-y-3 text-lg">
                <p>به‌جای بازیابی صرفاً بر اساس شباهت برداری، از روابط بین موجودیت‌ها استفاده می‌شود.</p>
                <p className="text-slate-300">برای سوال‌های چند-رابطه‌ای و تحلیلی بهتر جواب می‌دهد.</p>
              </div>
            ),
          },
        },
        {
          title: "Agentic RAG",
          desc: "ترکیب با Agentها برای استدلال چندمرحله‌ای",
          icon: Bot,
          modal: {
            title: "Agentic RAG",
            subtitle: "RAG + ابزار/Agent",
            content: (
              <div className="space-y-3 text-lg">
                <p>Agent می‌تواند چند مرحله retrieve انجام دهد، منابع را مقایسه کند و نتیجه را جمع‌بندی کند.</p>
                <p className="text-slate-300">برای کارهای چندمرحله‌ای و برنامه‌ریزی مناسب‌تر است.</p>
              </div>
            ),
          },
        },
        {
          title: "Parametric RAG",
          desc: "Fusion دانش در سطح پارامترهای مدل",
          icon: Cpu,
          modal: {
            title: "Parametric RAG",
            subtitle: "ادغام دانش در مدل",
            content: (
              <div className="space-y-3 text-lg">
                <p>به‌جای تزریق صرفاً در prompt، بخشی از دانش درون پارامترهای مدل ادغام می‌شود.</p>
                <p className="text-slate-300">هدف: پایداری بیشتر و وابستگی کمتر به طول context.</p>
              </div>
            ),
          },
        },
      ].map((item, i) => (
        <InfoCard
          key={i}
          modal={item.modal}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.2 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group"
        >
          <item.icon className="w-12 h-12 mb-4 text-slate-500 group-hover:text-primary transition-colors" />
          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
          <p className="text-slate-400">{item.desc}</p>
        </InfoCard>
      ))}
    </div>
  </SlideWrapper>
);

export const RAGMultimodal = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">RAG چندوجهی</h2>
    
    <div className="flex gap-8 items-center justify-center w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-1/3 space-y-6"
      >
        <InfoCard
          modal={{
            title: "ترکیب مدیا",
            subtitle: "Text + Image + Video",
            content: (
              <div className="space-y-3 text-lg">
                <p>در Multimodal RAG، بازیابی و زمینه‌سازی فقط متن نیست؛ مدیاهای دیگر هم وارد می‌شوند.</p>
                <p className="text-slate-300">نتیجه: پاسخ دقیق‌تر برای اسناد واقعی مثل گزارش‌ها و اسلایدها.</p>
              </div>
            ),
          }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <h3 className="text-xl font-bold mb-2 text-green-400">ترکیب مدیا</h3>
          <p>متن + تصویر + ویدیو</p>
        </InfoCard>
        <InfoCard
          modal={{
            title: "مثال‌ها",
            subtitle: "ColPali • VisRAG • NeMo Retriever",
            content: (
              <div className="space-y-3 text-lg">
                <p>این ابزارها روی بازیابی و فهم اسناد تصویری/چندرسانه‌ای تمرکز دارند.</p>
                <p className="text-slate-300">کاربرد: نمودار، دیاگرام، عکس، اسکرین‌شات و ویدیو.</p>
              </div>
            ),
          }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <h3 className="text-xl font-bold mb-2 text-purple-400">مثال‌ها</h3>
          <p>ColPali, VisRAG, NVIDIA NeMo Retriever</p>
        </InfoCard>
      </motion.div>

      <motion.div 
        className="w-1/3 flex flex-col items-center gap-4"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image size={150} className="text-slate-300" />
        <div className="text-center">
          <p className="text-2xl font-bold">تحلیل اسناد پیچیده</p>
          <p className="text-slate-400">چارت، دیاگرام، اسکرین‌شات</p>
        </div>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-12 text-2xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
    >
      "RAG دیگر فقط متن نیست؛ جهان واقعی را می‌بیند."
    </motion.div>
  </SlideWrapper>
);

export const RAGChallenges = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">چالش‌های RAG</h2>
    
    <motion.ul 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 text-2xl w-full max-w-3xl"
    >
      {[
        { text: "Retrieval Noisy: بازیابی اسناد نامرتبط که مدل را گمراه می‌کنند", color: "bg-yellow-500/10 border-yellow-500" },
        { text: "هزینه محاسباتی بالا: جستجوی برداری + اینفرس مدل سنگین است", color: "bg-red-500/10 border-red-500" },
        { text: "مسائل Privacy: ارسال داده‌های حساس به مدل‌های خارجی", color: "bg-blue-500/10 border-blue-500" },
        { text: "Poisoning پایگاه دانش: تزریق اطلاعات غلط (Indirect Jailbreak!)", color: "bg-purple-500/10 border-purple-500" }
      ].map((item, i) => (
        <motion.li 
          key={i}
          variants={itemAnim}
          className={`p-6 rounded-xl border-l-4 ${item.color}`}
        >
          {item.text}
        </motion.li>
      ))}
    </motion.ul>
  </SlideWrapper>
);
