import { Building2, MapPin, MessageSquareText, ShieldCheck } from 'lucide-react';
import { useApp } from '../store';
import { CONTACT_EMAIL, PLATFORM_PHONE, PLATFORM_PHONE_DISPLAY, PLATFORM_PHONE_READY } from '../config';

export function About() {
  const { t } = useApp();

  const what: [string, string][] = [
    [
      t('إعلانات أصحاب العقارات', 'Listings from owners'),
      t('أي حد عنده عقار للبيع أو للإيجار ينشره مجاناً لمدة 3 شهور، والإعلان بيظهر باسم صاحبه ورقمه.', 'Anyone with a property to sell or rent publishes it free for three months, and the listing appears under the owner\u2019s own name and number.')
    ],
    [
      t('سوق التنازل عن العقود', 'Contract assignments'),
      t('وحدة مشتراة بالتقسيط ومطلوب التنازل عنها: المنصة بتراجع المستندات وتدير التواصل بين الطرفين.', 'A unit bought in installments that the owner wants to assign: the platform reviews the documents and manages the contact between the two sides.')
    ],
    [
      t('جولات ثلاثية الأبعاد', '3D tours'),
      t('لما صاحب الإعلان يرفع مخطط الوحدة، الموقع يبني منه مجسماً تدور حوله وتمشي داخله. المقياس تقريبي، والجولة مش بديل عن المعاينة.', 'When a lister uploads the unit plan, the site builds a model you can orbit and walk through. The scale is approximate and a tour is no substitute for visiting.')
    ],
  ];

  return (
    <div className="mx-auto min-h-[70vh] max-w-4xl px-4 pb-24 pt-28 text-slate-800">
      <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-blue-700">
        <Building2 size={14} />
        {t('من نحن', 'About')}
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{t('عقار تينبو: عرض واضح للعقار', 'AqarTenpo: a clear view of a property')}</h1>
      <p className="mt-5 text-sm leading-7 text-slate-600">
        {t(
          'عقار تينبو منصة عقارية رقمية بتعرض عقارات للبيع والإيجار في محافظات مصر، ومعاها سوق للتنازل عن عقود التقسيط. الفكرة بسيطة: الإعلان يقول الحقيقة كاملة، والسعر سعر عرض مكتوب، واللي بيتكلم معاك تعرف مين هو.',
          'AqarTenpo is a digital real-estate platform for properties for sale and for rent across Egypt’s governorates, with a market for assigning installment contracts. The idea is simple: a listing says the full picture, a price is a written asking price, and you know who you are talking to.'
        )}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {what.map(([title, body]) => (
          <div key={title} className="rounded-[26px] bg-white p-5 ring-1 ring-slate-200">
            <h2 className="text-base font-black text-slate-950">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[26px] bg-white p-6 ring-1 ring-slate-200">
        <h2 className="text-base font-black text-slate-950">{t('مين بيشغّل المنصة', 'Who runs it')}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          {t(
            'المنصة بيشغّلها محمد شهاب من الإسكندرية، مصر. هو اللي بيرد على الأرقام والبريد اللي تحت، وهو المسؤول عن الإعلانات اللي المنصة بتديرها والرد على الاستفسارات.',
            'The platform is run by Mohamed Shehab from Alexandria, Egypt. He answers the phone number and email below, and he is the one who reviews listings and replies to inquiries.'
          )}
        </p>
        <p className="mt-3 flex items-center gap-2 text-sm font-bold text-slate-700">
          <MapPin size={15} className="text-blue-600" />
          {t('الإسكندرية، مصر', 'Alexandria, Egypt')}
        </p>
      </div>

      <div className="mt-8 rounded-[26px] bg-white p-6 ring-1 ring-slate-200">
        <h2 className="text-base font-black text-slate-950">{t('اللي بتلاقيه على الموقع بصراحة', 'What you will find here, stated plainly')}</h2>
        <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
          <li>
            {t(
              'بعض الإعلانات نماذج توضيحية معلّمة بكلمة «نموذج»، ودي مش عروض حقيقية للبيع أو الإيجار.',
              'Some listings are sample entries labelled «نموذج» (sample); they are not real offers to sell or rent.'
            )}
          </li>
          <li>
            {t(
              'كل الأسعار أسعار عرض كتبها المعلن، ومتوسطات سعر المتر محسوبة من الإعلانات المعروضة فقط، لأننا مش بنملك بيانات صفقات مسجّلة.',
              'Every price is an asking price written by the advertiser, and average price per meter comes only from listed ads, because we hold no registered transaction data.'
            )}
          </li>
          <li>
            {t(
              'إعلانات الوساطة والتنازل اللي المنصة بتديرها بتتراجع مستنداتها قبل النشر، وأي إعلان مخالف بيتشال.',
              'Listings the platform manages (brokerage and assignments) have their documents reviewed before publishing, and anything that breaks the rules is removed.'
            )}
          </li>
          <li>
            {t(
              'الوساطة الحصرية بنسبة 1.5% بتنطبق بس على الإعلانات اللي المنصة بتديرها، وبتتكتب في اتفاق قبل التنفيذ.',
              'Exclusive brokerage at 1.5% applies only to listings the platform manages and is written into an agreement before any work starts.'
            )}
          </li>
        </ul>
      </div>

      <div className="mt-8 rounded-[26px] bg-slate-950 p-6 text-white">
        <h2 className="flex items-center gap-2 text-base font-black">
          <MessageSquareText size={16} className="text-blue-300" />
          {t('كلمنا', 'Talk to us')}
        </h2>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          {t(
            'عندك عقار تعرضه، أو سؤال عن إعلان، أو ملاحظة على الموقع؟ ابعتلنا على طول.',
            'A property to list, a question about an ad, or something on the site that should change? Get in touch.'
          )}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-bold">
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20 hover:bg-white/20">
            {CONTACT_EMAIL}
          </a>
          {PLATFORM_PHONE_READY && (
            <>
              <a href={`tel:+${PLATFORM_PHONE}`} dir="ltr" className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20 hover:bg-white/20">
                {PLATFORM_PHONE_DISPLAY}
              </a>
              <a href={`https://wa.me/${PLATFORM_PHONE}`} className="rounded-full bg-emerald-500 px-4 py-2 text-slate-950 hover:bg-emerald-400">
                {t('واتساب', 'WhatsApp')}
              </a>
            </>
          )}
        </div>
      </div>

      <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-slate-500">
        <ShieldCheck size={14} className="mt-1 shrink-0 text-emerald-600" />
        {t(
          'تفاصيل البيانات اللي بنجمعها موجودة في سياسة الخصوصية، وقواعد الاستخدام في شروط الاستخدام.',
          'What data we collect is set out in the privacy policy, and the rules of use in the terms of use.'
        )}
      </p>
    </div>
  );
}
