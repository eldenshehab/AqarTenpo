import type { ReactNode } from 'react';
import { ShieldCheck, FileText } from 'lucide-react';
import { useApp } from '../store';
import { CONTACT_EMAIL, PLATFORM_PHONE_DISPLAY, PLATFORM_PHONE_READY } from '../config';

const UPDATED_AR = 'ديسمبر 2026';
const UPDATED_EN = 'December 2026';

function Shell({ icon, kicker, title, children }: { icon: ReactNode; kicker: string; title: string; children: ReactNode }) {
  return (
    <div className="mx-auto min-h-[70vh] max-w-3xl px-4 pb-24 pt-28 text-slate-800">
      <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-blue-700">
        {icon}
        {kicker}
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{title}</h1>
      <div className="mt-8 space-y-6 rounded-[28px] bg-white p-6 ring-1 ring-slate-200 md:p-8">{children}</div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-base font-black text-slate-950">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-7 text-slate-600">{children}</div>
    </section>
  );
}

function Contact() {
  const { t } = useApp();
  return (
    <p>
      {t('لأي طلب بخصوص بياناتك أو الإعلانات:', 'For any request about your data or a listing:')}{' '}
      <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="font-bold text-blue-700 hover:underline">
        {CONTACT_EMAIL}
      </a>
      {PLATFORM_PHONE_READY && (
        <>
          {' · '}
          <a href={`tel:+${PLATFORM_PHONE_DISPLAY.replace(/\D/g, '')}`} dir="ltr" className="font-bold text-blue-700 hover:underline">
            {PLATFORM_PHONE_DISPLAY}
          </a>
        </>
      )}
    </p>
  );
}

export function Privacy() {
  const { t } = useApp();
  return (
    <Shell icon={<ShieldCheck size={14} />} kicker={t('سياسة الخصوصية', 'Privacy policy')} title={t('خصوصيتك على عقار تينبو', 'Your privacy on AqarTenpo')}>
      <p className="text-xs font-bold text-slate-400">
        {t('آخر تحديث', 'Last updated')}: {t(UPDATED_AR, UPDATED_EN)}
      </p>

      <Block title={t('مين بيشغل المنصة', 'Who runs this platform')}>
        <p>
          {t(
            'عقار تينبو منصة عقارية رقمية يديرها محمد شهاب من الإسكندرية، مصر. الصفحة دي مكتوبة من اللي الموقع بيعمله فعلاً، وبتقول إيه البيانات اللي بتتجمع وفين بتروح.',
            'AqarTenpo is a digital real-estate platform operated by Mohamed Shehab from Alexandria, Egypt. This page is written from what the site actually does: what data it collects and where that data goes.'
          )}
        </p>
      </Block>

      <Block title={t('لما تعمل حساب', 'When you create an account')}>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>{t('الاسم والبريد الإلكتروني وكلمة السر. كلمة السر محفوظة مشفّرة عند Supabase Auth، ومحدش في المنصة بيشوفها.', 'Your name, email address and password. The password is stored hashed by Supabase Auth and nobody on the platform can read it.')}</li>
          <li>{t('رقم الموبايل لو كتبته، ونوع الحساب (فرد أو شركة).', 'Your mobile number if you enter it, and the account type (individual or company).')}</li>
          <li>{t('لو سجلت كشركة أو مكتب: اسم الشركة أو المكتب، رقم السجل التجاري، رقم الرخصة، ونبذة.', 'If you sign up as a company or office: the company or office name, commercial registration number, license number and a short bio.')}</li>
          <li>{t('لو دخلت بحساب جوجل: الاسم والبريد اللي جوجل بيبعتهم بس. مش بنشوف كلمة سرك ولا أي حاجة تانية في حسابك.', 'If you sign in with Google we receive only the name and email Google sends. We never see your password or anything else in your Google account.')}</li>
        </ul>
      </Block>

      <Block title={t('لما تنشر إعلان', 'When you publish a listing')}>
        <p>
          {t(
            'بنحفظ العنوان والوصف والسعر والمساحة وعدد الغرف والموقع والصور، ورقم التواصل اللي تختار تعرضه. الصور بتترفع على مساحة تخزين Supabase وبتتقدّم من رابط عام على نفس الخدمة، يعني أي حد معاه رابط الصورة يقدر يشوفها.',
            'We store the title, description, price, size, rooms, location and photos you enter, plus the contact number you choose to show. Photos are uploaded to Supabase storage and served from a public link on that service, so anyone with the photo link can open it.'
          )}
        </p>
        <p>
          {t(
            'رقم تواصلك بيتحفظ في جدول منفصل عن الإعلان، وبيظهر للي يدوس «اظهر الرقم» على صفحة الإعلان، وكل كشف بيتحسب في عدّاد الإعلان.',
            'Your contact number is kept in a table separate from the listing and is shown to whoever taps “show the number” on the listing page; each reveal is counted on the listing.'
          )}
        </p>
      </Block>

      <Block title={t('لما تبعت استفسار أو تحجز معاينة', 'When you send an inquiry or book a viewing')}>
        <p>
          {t(
            'بنحفظ الاسم ورقم الموبايل والملاحظات والتاريخ والوقت اللي تطلبهم، والاستفسار بيوصل لصاحب الإعلان عشان يرد عليك.',
            'We store the name, mobile number, notes and the date and time you request, and the inquiry reaches the listing owner so they can reply to you.'
          )}
        </p>
      </Block>

      <Block title={t('عدّاد الزيارات', 'Visit counting')}>
        <p>
          {t(
            'بنحسب عدد زوار الموقع بمعرّف عشوائي بيتخزن في متصفحك مع مسار الصفحة اللي فتحتها، عشان نعرف أي صفحة بيتفتح أكتر. مفيش اسم ولا إيميل ولا رقم IP في العدّاد، والسجلات دي بتتمسح بعد 90 يوم.',
            'We count visits with a random identifier stored in your browser together with the path of the page you opened, so we can see which pages get used. No name, email or IP address is stored in that counter, and those records are deleted after 90 days.'
          )}
        </p>
      </Block>

      <Block title={t('اللي مش موجود على الموقع', 'What the site does not use')}>
        <p>
          {t(
            'مفيش Google Analytics ولا بيكسل فيسبوك ولا أي أداة تتبع إعلانية. ومفيش إعلانات مدفوعة، ومبنبيعش بياناتك ولا بنشاركها مع شركات دعاية.',
            'There is no Google Analytics, no Facebook pixel and no advertising tracker of any kind. There are no paid ads on the site, and we do not sell your data or share it with advertising companies.'
          )}
        </p>
      </Block>

      <Block title={t('فين البيانات بتتحفظ', 'Where the data lives')}>
        <p>
          {t(
            'قاعدة البيانات والصور وجلسات الدخول على Supabase، والموقع مستضاف على Vercel. أزرار الواتساب والاتصال بتفتح تطبيقك مباشرة ومش بتبعت للمنصة أي حاجة عن المكالمة.',
            'The database, photos and sign-in sessions are held on Supabase, and the site is hosted on Vercel. The WhatsApp and call buttons open your own app directly; nothing about that call is sent to the platform.'
          )}
        </p>
      </Block>

      <Block title={t('اللي بيتحفظ في متصفحك', 'What is kept in your browser')}>
        <p>
          {t(
            'جلسة الدخول، اللغة، المفضلة، البحث المحفوظ، قائمة المقارنة، ومعرّف الزائر. تقدر تمسحهم في أي وقت من إعدادات المتصفح، وده مش بيمسح حسابك.',
            'Your sign-in session, language, saved properties, saved searches, comparison list and the visitor identifier. You can clear them from your browser settings at any time; doing so does not delete your account.'
          )}
        </p>
      </Block>

      <Block title={t('مدة الاحتفاظ', 'How long it is kept')}>
        <p>
          {t(
            'الإعلان بينتهي بعد 3 شهور من نشره. سجلات الزيارات بتتمسح بعد 90 يوم. بيانات الحساب والإعلانات والاستفسارات بتفضل لحد ما تطلب حذفها.',
            'A listing expires three months after it is published. Visit records are deleted after 90 days. Account details, listings and inquiries stay until you ask for them to be deleted.'
          )}
        </p>
      </Block>

      <Block title={t('حقوقك', 'Your rights')}>
        <p>
          {t(
            'تقدر تطلب نسخة من بياناتك أو حذف حسابك وإعلاناتك، وابعت الطلب من البريد المسجل عندنا. مفيش زرار لحذف الحساب من الموقع لحد الآن، فالطلب بيتم على البريد وبنمسح البيانات.',
            'You can ask for a copy of your data or for your account and listings to be deleted by writing from the email address registered with us. There is no delete-account button on the site yet, so the request is handled by email and the data is removed.'
          )}
        </p>
      </Block>

      <Block title={t('تغييرات على الصفحة', 'Changes to this page')}>
        <p>
          {t(
            'لو اتغير حاجة هنا، بنحدّث تاريخ آخر تعديل اللي فوق.',
            'If anything here changes, the date at the top is updated.'
          )}
        </p>
      </Block>

      <Block title={t('تواصل', 'Contact')}>
        <Contact />
      </Block>
    </Shell>
  );
}

export function Terms() {
  const { t } = useApp();
  return (
    <Shell icon={<FileText size={14} />} kicker={t('شروط الاستخدام', 'Terms of use')} title={t('قواعد استخدام عقار تينبو', 'The rules for using AqarTenpo')}>
      <p className="text-xs font-bold text-slate-400">
        {t('آخر تحديث', 'Last updated')}: {t(UPDATED_AR, UPDATED_EN)}
      </p>

      <Block title={t('دور المنصة', 'What the platform is')}>
        <p>
          {t(
            'عقار تينبو منصة بتعرض إعلانات عقارية وبتوصل بين البائع والمشتري والمستأجر والوسيط. المنصة مش طرف في البيع أو الإيجار، والعقد بيتم بين الطرفين مباشرة إلا لو الإعلان مكتوب عليه إن المنصة بتديره.',
            'AqarTenpo is a platform that publishes property listings and connects sellers, buyers, tenants and brokers. The platform is not a party to a sale or a lease: the contract is between the two sides directly, unless the listing states that the platform manages it.'
          )}
        </p>
      </Block>

      <Block title={t('الإعلانات النموذجية', 'Sample listings')}>
        <p>
          {t(
            'بعض الإعلانات على الموقع معروضة كنماذج توضيحية للشكل والتصنيف، وبتكون معلّمة بكلمة «نموذج» على الكارت. النماذج دي مش عروض بيع أو إيجار حقيقية، وأسعارها للتوضيح فقط.',
            'Some listings are shown as sample entries to demonstrate the layout and categories, and they carry a «نموذج» / sample label on the card. They are not real offers to sell or rent, and their prices are illustrative only.'
          )}
        </p>
      </Block>

      <Block title={t('الأسعار والأرقام', 'Prices and figures')}>
        <p>
          {t(
            'كل الأسعار على المنصة هي أسعار عرض كتبها المعلن، وليست أسعار صفقات تمت. متوسطات سعر المتر محسوبة من الإعلانات المعروضة فقط، ومفيش عندنا بيانات صفقات مسجلة.',
            'Every price on the platform is an asking price written by the advertiser, not a completed transaction. Average price per meter is calculated from listed ads only; we hold no registered transaction data.'
          )}
        </p>
      </Block>

      <Block title={t('الجولات ثلاثية الأبعاد', '3D tours')}>
        <p>
          {t(
            'الجولة ثلاثية الأبعاد بتتبني من المخطط اللي بيرفعه المعلن، والمقياس فيها تقريبي. الجولة مش بديل عن المعاينة على الأرض، والقرار النهائي بيعتمد على معاينة الوحدة والمستندات.',
            'A 3D tour is built from the plan the advertiser uploads and its scale is approximate. A tour is not a substitute for visiting the unit, and the final decision rests on viewing the property and its documents.'
          )}
        </p>
      </Block>

      <Block title={t('الوساطة الحصرية والتنازل', 'Exclusive brokerage and assignments')}>
        <p>
          {t(
            'الوساطة الحصرية بنسبة 1.5% بتنطبق على الإعلانات اللي المنصة بتديرها، وبتتكتب في اتفاق منفصل قبل التنفيذ. في التنازل عن عقود التقسيط، المنصة بتراجع المستندات وتدير التواصل، والقرار النهائي للمشتري والمطور.',
            'Exclusive brokerage at 1.5% applies to listings the platform manages and is written into a separate agreement before any work starts. For installment-contract assignments the platform reviews the documents and manages the contact; the final decision belongs to the buyer and the developer.'
          )}
        </p>
      </Block>

      <Block title={t('مسؤوليتك', 'Your responsibility')}>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>
            {t(
              'إن البيانات اللي بتكتبها صحيحة، وإنك مالك العقار أو مفوض من مالكه.',
              'The details you enter are accurate and you own the property or are authorised by its owner.'
            )}
          </li>
          <li>
            {t(
              'ممنوع نشر إعلان وهمي أو مكرر أو صور مش بتاعتك. المنصة بتشيل أي إعلان مخالف، وإعلانات الوساطة والتنازل اللي المنصة بتديرها بتتراجع مستنداتها قبل النشر.',
              'Fake, duplicate or misappropriated listings are not allowed. The platform removes any listing that breaks these rules, and listings it manages (brokerage and assignments) have their documents reviewed before publishing.'
            )}
          </li>
          <li>
            {t(
              'حسابك مسؤوليتك: متشاركش كلمة السر، والمنصة مش مسؤولة عن أي استخدام لحسابك بكلمة سرك.',
              'Your account is yours: do not share your password, and the platform is not responsible for use of your account made with your password.'
            )}
          </li>
        </ul>
      </Block>

      <Block title={t('حدود المسؤولية', 'Limits of responsibility')}>
        <p>
          {t(
            'المنصة بتشيل الإعلانات المخالفة اللي بتوصلها، لكنها مش بتضمن دقة كل بيان كتبه المعلن، ولا بتضمن إتمام أي صفقة. بنعمل اللي نقدر عليه عشان الموقع يشتغل صح، ومفيش ضمان إنه هيشتغل من غير توقف.',
            'The platform removes listings that break the rules, but it does not guarantee the accuracy of every detail an advertiser writes and does not guarantee that any deal completes. We do our best to keep the site working, with no guarantee of uninterrupted service.'
          )}
        </p>
      </Block>

      <Block title={t('القانون المطبق', 'Governing law')}>
        <p>{t('الشروط دي بتخضع لقوانين جمهورية مصر العربية.', 'These terms are governed by the laws of the Arab Republic of Egypt.')}</p>
      </Block>

      <Block title={t('تواصل', 'Contact')}>
        <Contact />
      </Block>
    </Shell>
  );
}
