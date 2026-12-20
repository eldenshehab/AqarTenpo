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

      <Block title={t('مين المسؤول عن بياناتك', 'Who runs this platform')}>
        <p>
          {t(
            'عقار تينبو منصة عقارية رقمية يديرها محمد شهاب من الإسكندرية، مصر. الصفحة دي بتشرح إيه البيانات اللي بنجمعها، وليه، وإزاي تقدر تطلب حذفها.',
            'AqarTenpo is a digital real-estate platform operated by Mohamed Shehab from Alexandria, Egypt. This page explains what data we collect, why, and how you can ask for it to be deleted.'
          )}
        </p>
      </Block>

      <Block title={t('البيانات اللي بنجمعها', 'What we collect')}>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>
            {t(
              'بيانات الحساب: الاسم والبريد الإلكتروني ورقم الموبايل اللي بتسجل بيهم.',
              'Account details: the name, email address and mobile number you sign up with.'
            )}
          </li>
          <li>
            {t(
              'لو سجلت بحساب جوجل، بناخد الاسم والبريد من جوجل وبس. مش بنوصل لكلمة سرك ولا لأي حاجة تانية في حسابك.',
              'If you sign in with Google we receive your name and email only. We never see your password or anything else in your Google account.'
            )}
          </li>
          <li>
            {t(
              'بيانات الإعلان: الوصف والسعر والمساحة والصور والموقع اللي بتكتبهم بنفسك، ورقم التواصل اللي تختار تعرضه.',
              'Listing details: the description, price, size, photos and location you enter yourself, plus the contact number you choose to show.'
            )}
          </li>
          <li>
            {t(
              'الاستفسارات: الرسائل اللي بتبعتهم من صفحة إعلان أو من صفحة وسيط، وبيانات حجز المعاينة.',
              'Inquiries: messages you send from a listing or a broker page, and viewing-booking details.'
            )}
          </li>
          <li>
            {t(
              'بيانات تقنية بسيطة: نوع المتصفح والجهاز، والصفحات اللي بتفتحها على الموقع، عشان نعرف نصلح اللي مش شغال.',
              'Basic technical data: browser and device type, and the pages you open, so we can fix what is broken.'
            )}
          </li>
        </ul>
      </Block>

      <Block title={t('فين بنحفظ البيانات', 'Where the data is stored')}>
        <p>
          {t(
            'قاعدة البيانات والصور محفوظين على Supabase، والموقع مستضاف على Vercel. الوصول لبيانات الحسابات محصور على إدارة المنصة.',
            'The database and photos are stored on Supabase and the site is hosted on Vercel. Access to account data is limited to the platform operator.'
          )}
        </p>
      </Block>

      <Block title={t('ملفات المتصفح', 'Cookies and local storage')}>
        <p>
          {t(
            'بنستخدم تخزين المتصفح (localStorage) عشان تسجيل الدخول يفضل مفتوح، والمفضلة، والبحث المحفوظ، ومقارنة العقارات. مش بنستخدم أدوات تتبع إعلانية من طرف تالت.',
            'We use browser storage (localStorage) to keep you signed in and to remember your saved properties, saved searches and comparisons. We do not use third-party advertising trackers.'
          )}
        </p>
      </Block>

      <Block title={t('اللي مش بنعمله', 'What we do not do')}>
        <p>
          {t(
            'مش بنبيع بياناتك ولا بنشاركها مع شركات دعاية أو وسطاء. بنشارك بيانات التواصل بتاعت إعلانك مع اللي بيتواصل معاك بخصوص الإعلان ده بس.',
            'We do not sell your data or share it with advertisers or brokers. The contact details on your listing are shown to people who inquire about that listing.'
          )}
        </p>
      </Block>

      <Block title={t('مدة الاحتفاظ وحقوقك', 'How long we keep it, and your rights')}>
        <p>
          {t(
            'بنسيب بيانات الحساب والإعلان لحد ما تطلب حذفهم أو تحذف الإعلان بنفسك. تقدر في أي وقت تطلب نسخة من بياناتك أو حذف حسابك وإعلاناتك، وبننفذ الطلب خلال مدة معقولة.',
            'Account and listing data stays until you ask for it to be deleted or delete the listing yourself. You can ask for a copy of your data or for your account and listings to be deleted at any time, and we act on it within a reasonable period.'
          )}
        </p>
      </Block>

      <Block title={t('تغييرات على الصفحة', 'Changes to this page')}>
        <p>
          {t(
            'لو غيرنا حاجة هنا، بنحدّث تاريخ آخر تعديل اللي فوق. استمرارك في استخدام الموقع بعد التحديث معناه إنك موافق على النسخة الجديدة.',
            'If anything here changes we update the date at the top. Continuing to use the site after an update means you accept the new version.'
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
              'ممنوع نشر إعلان وهمي أو مكرر أو صور مش بتاعتك، والمنصة بتراجع الإعلانات قبل النشر وبتشيل أي إعلان مخالف.',
              'Fake, duplicate or misappropriated listings are not allowed. Listings are reviewed before publishing and any listing that breaks these rules is removed.'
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
            'المنصة بتراجع الإعلانات لكنها مش بتضمن دقة كل بيان كتبه المعلن، ولا بتضمن إتمام أي صفقة. بنعمل اللي نقدر عليه عشان الموقع يشتغل صح، ومفيش ضمان إنه هيشتغل من غير توقف.',
            'Listings are reviewed, but the platform does not guarantee the accuracy of every detail an advertiser writes and does not guarantee that any deal completes. We do our best to keep the site working, with no guarantee of uninterrupted service.'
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
