import type { Property } from './data';

/* The number buyers call for listings that AqarTenpo manages (assignments and brokerage).
   Set VITE_PLATFORM_PHONE in Vercel with the real company number. */
export const PLATFORM_PHONE = String(import.meta.env.VITE_PLATFORM_PHONE || '201000000000').replace(/\D/g, '');
export const PLATFORM_PHONE_DISPLAY = `+${PLATFORM_PHONE}`;

/* هل الرقم مضبوط فعلاً؟ الرقم التجريبي 201000000000 معناه إن الزرار مش جاهز بعد. */
export const PLATFORM_PHONE_READY = PLATFORM_PHONE !== '201000000000' && PLATFORM_PHONE.length >= 10;

/* رقم حقيقي فعلاً: مش الرقم التجريبي 2010000000xx اللي في بيانات العرض. */
export const isRealPhone = (phone?: string) => {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 10 && !digits.startsWith('2010000000');
};

/* إيميل التواصل: يتغير من إعدادات Vercel من غير تعديل كود. */
export const CONTACT_EMAIL = String(import.meta.env.VITE_CONTACT_EMAIL || 'info@aqartenpo.com').trim();

/* إعلان نموذجي: الإعلانات المرفقة مع الموقع معرّفاتها أرقام قصيرة، وإعلانات الداتابيز UUID. */
export const isSample = (p: Pick<Property, 'id'>) => /^(\d{1,4}|x\d+|as\d+)$/.test(String(p.id));

/* Managed listings: AqarTenpo publishes them and talks to buyers. The owner's number stays
   private and only the admin can read it. Every other listing shows its owner's number. */
export const isManaged = (p: Pick<Property, 'assignment' | 'mode'>) => Boolean(p.assignment) || p.mode === 'brokerage';

/* True only when a user is logged in AND the listing has an owner AND they match.
   (Plain `p.ownerId === user?.id` is true when both are undefined, which would leak private data.) */
export const isOwnerOf = (p: Pick<Property, 'ownerId'>, user: { id: string } | null | undefined) =>
  Boolean(user && p.ownerId && p.ownerId === user.id);
