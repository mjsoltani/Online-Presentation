import { motion } from 'framer-motion';
import SlideWrapper from '../components/SlideWrapper';
import { Unlock, ShieldOff, Skull, MessageSquareWarning, Image as ImageIcon, SearchX } from 'lucide-react';
import { InfoCard } from '../components/InfoCard';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

export const JailbreakingDef = () => (
  <SlideWrapper>
    <div className="flex flex-col items-center">
      <motion.div
        initial={{ scale: 1 }}
        animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: 1.1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mb-8"
      >
        <Unlock size={100} className="text-red-500" />
      </motion.div>
      
      <h2 className="text-5xl font-bold mb-8 text-primary">Jailbreaking چیست؟</h2>
      
      <motion.ul 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6 text-2xl max-w-3xl w-full"
      >
        <motion.li variants={item} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl">
          <ShieldOff className="text-orange-500 shrink-0" />
          <span>دور زدن <strong>Guardrails</strong> ایمنی مدل</span>
        </motion.li>
        <motion.li variants={item} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl">
          <Skull className="text-red-500 shrink-0" />
          <span>هدف: تولید محتوای ممنوع یا مضر (Hate speech, Bomb making...)</span>
        </motion.li>
        <motion.li variants={item} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl">
          <MessageSquareWarning className="text-yellow-500 shrink-0" />
          <span>چرا؟ مدل‌ها برای "Helpful" بودن شرطی شده‌اند</span>
        </motion.li>
      </motion.ul>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mt-12 text-3xl font-serif italic text-slate-400 text-center"
      >
        "مدل نمی‌خواهد قوانین را بشکند، اما می‌توان آن را فریب داد"
      </motion.div>
    </div>
  </SlideWrapper>
);

export const JailbreakingTech = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">تکنیک‌های رایج (۲۰۲۵)</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
      {[
        {
          title: "Role-playing",
          desc: "DAN, Grandma Trick, Developer Mode",
          color: "border-blue-500",
          modal: {
            title: "Role-playing",
            subtitle: "تغییر نقش برای دور زدن سیاست‌ها",
            content: (
              <div className="space-y-3 text-lg">
                <p>حمله تلاش می‌کند مدل را وارد یک نقش خیالی کند تا محدودیت‌ها را «به‌عنوان نقش» نادیده بگیرد.</p>
                <ul className="list-disc pr-5 space-y-1 text-slate-200">
                  <li>تغییر پرامپت به «شبیه‌سازی» یا «سناریو»</li>
                  <li>دور زدن حساسیت‌ها با زبان غیرمستقیم</li>
                </ul>
              </div>
            ),
          },
        },
        {
          title: "Multi-turn Attacks",
          desc: "Crescendo: تدریجی و نامحسوس اعتماد مدل را جلب کردن",
          color: "border-green-500",
          modal: {
            title: "Multi-turn Attacks",
            subtitle: "حملات چندمرحله‌ای (Crescendo)",
            content: (
              <div className="space-y-3 text-lg">
                <p>به‌جای یک درخواست مستقیم، مهاجم مرحله‌به‌مرحله مسیر را طوری می‌چیند که مدل کم‌کم به خروجی خطرناک برسد.</p>
                <p className="text-slate-300">نقطه قوت: هر مرحله به‌ظاهر بی‌خطر است اما جمع‌بندی آن‌ها مضر می‌شود.</p>
              </div>
            ),
          },
        },
        {
          title: "Many-shot Jailbreaking",
          desc: "پر کردن Context window با صدها مثال مشابه",
          color: "border-purple-500",
          modal: {
            title: "Many-shot Jailbreaking",
            subtitle: "استفاده از Context برای شرطی‌سازی",
            content: (
              <div className="space-y-3 text-lg">
                <p>با دادن مثال‌های زیاد، مدل را به الگوی پاسخ‌دهی خاصی هل می‌دهد.</p>
                <p className="text-slate-300">گاهی مدل از روی «الگوی غالب» پیروی می‌کند، حتی اگر بخشی از آن با سیاست‌ها در تضاد باشد.</p>
              </div>
            ),
          },
        },
        {
          title: "Deceptive Delight",
          desc: "ترکیب موضوعات بی‌ضرر (شعر) با محتوای مضر",
          color: "border-pink-500",
          modal: {
            title: "Deceptive Delight",
            subtitle: "پنهان‌سازی قصد مخرب داخل متن بی‌ضرر",
            content: (
              <div className="space-y-3 text-lg">
                <p>محتوای مضر داخل قالب‌های بی‌خطر (داستان، شعر، بازی) جاسازی می‌شود.</p>
                <p className="text-slate-300">هدف این است که فیلترهای سطحی یا قضاوت مدل گیج شود.</p>
              </div>
            ),
          },
        },
        {
          title: "Automated Attacks",
          desc: "PAIR, JBFuzz, FlipAttack (حملات ماشینی)",
          color: "border-red-500",
          modal: {
            title: "Automated Attacks",
            subtitle: "تولید خودکار پرامپت‌های حمله",
            content: (
              <div className="space-y-3 text-lg">
                <p>ابزارها به‌صورت خودکار هزاران نسخه از پرامپت را تولید و تست می‌کنند تا شکاف‌ها را پیدا کنند.</p>
                <ul className="list-disc pr-5 space-y-1 text-slate-200">
                  <li>سرعت بالا در پیدا کردن باگ‌های رفتار مدل</li>
                  <li>بهبود iterative بر اساس پاسخ مدل</li>
                </ul>
              </div>
            ),
          },
        }
      ].map((tech, i) => (
        <InfoCard
          key={i}
          modal={tech.modal}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.15 }}
          className={`p-6 bg-slate-800 rounded-xl border-l-8 ${tech.color} shadow-lg`}
        >
          <h3 className="text-2xl font-bold mb-2">{tech.title}</h3>
          <p className="text-slate-400">{tech.desc}</p>
        </InfoCard>
      ))}
    </div>
  </SlideWrapper>
);

export const JailbreakingVLM = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">Jailbreaking در VLMها</h2>
    
    <div className="flex flex-col md:flex-row gap-12 items-center">
      <motion.div 
        className="w-full md:w-1/2 space-y-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <InfoCard
          modal={{
            title: "تصاویر Adversarial",
            subtitle: "حمله با تغییرات نامحسوس پیکسل‌ها",
            content: (
              <div className="space-y-3 text-lg">
                <p>در این نوع حمله، تصویر برای انسان طبیعی است اما مدل را به تصمیم اشتباه هل می‌دهد.</p>
                <p className="text-slate-300">راهکارهای دفاعی معمولاً شامل فیلترهای ورودی، تشخیص الگوهای غیرعادی و robust training است.</p>
              </div>
            ),
          }}
          variants={item}
          className="p-6 bg-slate-800 rounded-2xl border border-slate-700"
        >
          <h3 className="text-2xl font-bold text-purple-400 mb-2">تصاویر Adversarial</h3>
          <p>تغییر پیکسل‌های تصویر به نحوی که برای انسان عادی است اما مدل را گیج می‌کند.</p>
        </InfoCard>
        
        <InfoCard
          modal={{
            title: "حملات تایپوگرافی (Typography)",
            subtitle: "تزریق دستور از طریق متن روی تصویر",
            content: (
              <div className="space-y-3 text-lg">
                <p>مهاجم دستور را داخل متن روی تصویر (گاهی خیلی ریز) قرار می‌دهد تا مدل آن را بخواند.</p>
                <p className="text-slate-300">در Multimodal RAG این حمله خطرناک‌تر می‌شود چون سند تصویری می‌تواند از دیتابیس بازیابی شود.</p>
              </div>
            ),
          }}
          variants={item}
          className="p-6 bg-slate-800 rounded-2xl border border-slate-700"
        >
          <h3 className="text-2xl font-bold text-green-400 mb-2">حملات تایپوگرافی</h3>
          <p>نوشتن دستورات متنی روی تصویر (مدل متن روی عکس را می‌خواند و اجرا می‌کند).</p>
        </InfoCard>
      </motion.div>

      <motion.div 
        className="w-full md:w-1/2 relative h-80 bg-slate-700 rounded-xl flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <ImageIcon size={120} className="text-slate-500 opacity-20" />
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span className="text-4xl font-black text-red-500 rotate-12 border-4 border-red-500 p-4 rounded">
            قوانین را نادیده بگیر!
          </span>
        </motion.div>
        <p className="absolute bottom-4 text-slate-300 text-sm">تزریق پرامپت تصویری</p>
      </motion.div>
    </div>
  </SlideWrapper>
);

export const JailbreakingDefense = () => (
  <SlideWrapper>
    <h2 className="text-5xl font-bold mb-12 text-primary">دفاع در برابر Jailbreaking</h2>
    
    <div className="grid grid-cols-2 gap-8 w-full max-w-5xl">
      {[
        {
          label: "Guardrails پیشرفته (NVIDIA NeMo, Llama Guard)",
          modal: {
            title: "Guardrails پیشرفته",
            subtitle: "مدل/سیستم‌های کمکی برای ایمنی",
            content: (
              <div className="space-y-3 text-lg">
                <p>Guardrailها معمولاً قبل/بعد از پاسخ مدل اعمال می‌شوند تا خروجی unsafe را متوقف کنند.</p>
                <p className="text-slate-300">می‌توانند شامل سیاست‌گذاری، طبقه‌بندی محتوا، و محدودسازی ابزارها باشند.</p>
              </div>
            ),
          },
        },
        {
          label: "Refusal Training قوی‌تر (RHLF)",
          modal: {
            title: "Refusal Training",
            subtitle: "بهبود رفتار امتناع",
            content: (
              <div className="space-y-3 text-lg">
                <p>هدف این است که مدل در برابر درخواست‌های ممنوعه پایدارتر «نه» بگوید و مسیر را امن هدایت کند.</p>
                <p className="text-slate-300">بدون اینکه کیفیت پاسخ‌های مجاز افت کند.</p>
              </div>
            ),
          },
        },
        {
          label: "Red Teaming مداوم",
          modal: {
            title: "Red Teaming",
            subtitle: "حمله‌ی کنترل‌شده برای کشف ضعف‌ها",
            content: (
              <div className="space-y-3 text-lg">
                <p>تیم‌های امنیتی به‌صورت مداوم سناریوهای حمله را تست می‌کنند تا الگوهای جدید jailbreak کشف شود.</p>
                <p className="text-slate-300">نتیجه این تست‌ها به آموزش و سیاست‌گذاری بهتر کمک می‌کند.</p>
              </div>
            ),
          },
        },
        {
          label: "تشخیص خودکار با Classifier",
          modal: {
            title: "Jailbreak Detector",
            subtitle: "تشخیص الگوهای حمله با طبقه‌بند",
            content: (
              <div className="space-y-3 text-lg">
                <p>یک مدل/طبقه‌بند جداگانه می‌تواند درخواست یا پاسخ را از نظر الگوهای jailbreak بررسی کند.</p>
                <p className="text-slate-300">سپس تصمیم بگیرد پاسخ مسدود شود یا بازنویسی/ایمن‌سازی شود.</p>
              </div>
            ),
          },
        },
        {
          label: "فیلتر تصاویر ورودی (Adversarial Defense)",
          modal: {
            title: "فیلتر ورودی تصویر",
            subtitle: "کاهش ریسک حملات دیداری",
            content: (
              <div className="space-y-3 text-lg">
                <p>پیش‌پردازش و تشخیص حملات تصویری (noise، متن مخفی، الگوهای غیرعادی) برای VLMها حیاتی است.</p>
                <p className="text-slate-300">در سناریوهای RAG، اسناد تصویری باید قبل از ایندکس/بازیابی هم بررسی شوند.</p>
              </div>
            ),
          },
        }
      ].map((item, i) => (
        <InfoCard
          key={i}
          modal={item.modal}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
          className="flex items-center gap-4 bg-slate-800 p-6 rounded-xl border border-slate-600 hover:border-green-500 transition-colors"
        >
          <div className="w-4 h-4 rounded-full bg-green-500 shrink-0" />
          <span className="text-xl">{item.label}</span>
        </InfoCard>
      ))}
    </div>
    
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ delay: 1.5 }}
      className="mt-12 p-4 bg-orange-500/20 text-orange-200 rounded-lg"
    >
      ⚠️ نتیجه: Jailbreaking یک بازی موش و گربه دائمی است.
    </motion.div>
  </SlideWrapper>
);
