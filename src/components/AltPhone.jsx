import WhatsAppPhone from './WhatsAppPhone';
import { isWhatsAppUsername } from '../utils/phoneUtils';

/**
 * A customer's alternative number (admins only): a second phone number, or a
 * WhatsApp @username when the customer hides the number behind one. A number
 * opens a WhatsApp chat; a username can only be searched in WhatsApp, so it is
 * shown as text. "Message here" marks the chat the customer prefers, e.g. when
 * the main number has disappearing messages on.
 */
export default function AltPhone({ profile, className = '', iconClassName = 'w-3.5 h-3.5' }) {
  const alt = profile?.alt_phone?.trim();
  if (!alt) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 flex-wrap ${className}`}>
      <span className="text-slate-500">Alt:</span>
      {isWhatsAppUsername(alt) ? (
        <span className="text-green-400" title="WhatsApp username: search it in WhatsApp">
          {alt}
        </span>
      ) : (
        <WhatsAppPhone phone={alt} iconClassName={iconClassName} />
      )}
      {profile.alt_phone_preferred && (
        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-300">
          Message here
        </span>
      )}
    </span>
  );
}
