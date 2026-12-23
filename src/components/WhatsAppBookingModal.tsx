import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { X, MessageCircle, Copy, Check, AlertCircle, ExternalLink } from 'lucide-react';
import { PROJECT_TYPES, type ProjectTypeOption } from '../data/portfolio';
import { buildWhatsAppUrl, isWhatsAppNumberConfigured } from '../config/site';
import ProjectTypeSelect from './ProjectTypeSelect';

interface WhatsAppBookingModalProps {
  open: boolean;
  initialProjectType?: ProjectTypeOption;
  onClose: () => void;
}

interface FormErrors {
  clientName?: string;
  projectType?: string;
  description?: string;
}

export default function WhatsAppBookingModal({
  open,
  initialProjectType = 'Web Application',
  onClose,
}: WhatsAppBookingModalProps) {
  const [clientName, setClientName] = useState('');
  const [projectType, setProjectType] = useState<ProjectTypeOption>(initialProjectType);
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const numberConfigured = isWhatsAppNumberConfigured();

  useEffect(() => {
    setProjectType(initialProjectType);
  }, [initialProjectType]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => nameInputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.querySelector('[role="combobox"][aria-expanded="true"]')) {
          return;
        }
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const selectedTypeLabel = useMemo(() => {
    return PROJECT_TYPES.find((t) => t.value === projectType)?.labelAr ?? projectType;
  }, [projectType]);

  const formattedMessage = useMemo(() => {
    const lines = [
      'مرحباً محمد الباقر،',
      'أرغب في مناقشة وحجز مشروع برمجي جديد:',
      '',
      `الاسم: ${clientName.trim() || '—'}`,
      `نوع المشروع: ${selectedTypeLabel} (${projectType})`,
      `وصف المشروع:\n${description.trim() || '—'}`,
    ];
    if (budget.trim()) {
      lines.push(`الميزانية التقديرية: ${budget.trim()}`);
    }
    if (deliveryDate.trim()) {
      lines.push(`موعد التسليم المتوقع: ${deliveryDate.trim()}`);
    }
    lines.push('', 'شكراً لك، وبانتظار تواصلك.');
    return lines.join('\n');
  }, [clientName, selectedTypeLabel, projectType, description, budget, deliveryDate]);

  if (!open) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (clientName.trim().length < 2) {
      nextErrors.clientName = 'يرجى إدخال اسمك الكامل (حرفين على الأقل).';
    }
    if (!projectType) {
      nextErrors.projectType = 'يرجى اختيار نوع المشروع.';
    }
    if (description.trim().length < 10) {
      nextErrors.description = 'يرجى كتابة وصف مختصر واضح للمشروع (10 أحرف على الأقل).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildWhatsAppUrl(formattedMessage);
    setSubmittedNotice(true);

    // Anchor click avoids window.open popup blocking inside sandboxed iframes
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D0B]/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#30352E] bg-[#191D19] p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#30352E] pb-5">
          <div>
            <p className="font-en text-xs font-medium text-[#B8D96B]" dir="ltr">
              WhatsApp Project Booking
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 text-2xl font-bold text-[#F2F1EB]"
            >
              احجز مشروعك
            </h2>
            <p className="mt-1 text-sm text-[#92958C]">
              املأ تفاصيل المشروع وسأجهّز لك رسالة WhatsApp منظمة ومباشرة.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة الحجز"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#30352E] bg-[#111311] text-[#C7C8BE] transition-colors hover:border-[#B8D96B] hover:text-[#F2F1EB]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Client Name */}
          <div>
            <label htmlFor="client-name" className="mb-2 block text-sm font-medium text-[#F2F1EB]">
              الاسم الكامل <span className="text-[#B8D96B]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="client-name"
              type="text"
              value={clientName}
              onChange={(e) => {
                setClientName(e.target.value);
                if (errors.clientName) setErrors((prev) => ({ ...prev, clientName: undefined }));
              }}
              placeholder="مثال: علي حسين"
              className={`min-h-[46px] w-full rounded-xl border bg-[#111311] px-4 py-2.5 text-sm text-[#F2F1EB] placeholder-[#686C64] transition-colors focus:border-[#B8D96B] focus:outline-none ${
                errors.clientName ? 'border-[#d48b6b]' : 'border-[#30352E]'
              }`}
              required
            />
            {errors.clientName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#e3a386]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{errors.clientName}</span>
              </p>
            )}
          </div>

          {/* Project Type */}
          <div>
            <label htmlFor="project-type" className="mb-2 block text-sm font-medium text-[#F2F1EB]">
              نوع المشروع <span className="text-[#B8D96B]">*</span>
            </label>
            <ProjectTypeSelect
              id="project-type"
              value={projectType}
              onChange={(nextValue) => setProjectType(nextValue)}
            />
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="project-desc" className="mb-2 block text-sm font-medium text-[#F2F1EB]">
              وصف المشروع <span className="text-[#B8D96B]">*</span>
            </label>
            <textarea
              id="project-desc"
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
              }}
              placeholder="اشرح بإيجاز فكرة المشروع، الهدف منه، وأبرز الميزات المطلوبة..."
              className={`w-full rounded-xl border bg-[#111311] px-4 py-3 text-sm leading-relaxed text-[#F2F1EB] placeholder-[#686C64] transition-colors focus:border-[#B8D96B] focus:outline-none ${
                errors.description ? 'border-[#d48b6b]' : 'border-[#30352E]'
              }`}
              required
            />
            {errors.description && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#e3a386]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{errors.description}</span>
              </p>
            )}
          </div>

          {/* Optional Fields Row */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="project-budget" className="mb-2 block text-sm font-medium text-[#F2F1EB]">
                الميزانية التقديرية <span className="text-xs font-normal text-[#92958C]">(اختياري)</span>
              </label>
              <input
                id="project-budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="مثال: 500$ أو قابل للاتفاق"
                className="min-h-[46px] w-full rounded-xl border border-[#30352E] bg-[#111311] px-4 py-2.5 text-sm text-[#F2F1EB] placeholder-[#686C64] transition-colors focus:border-[#B8D96B] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="delivery-date" className="mb-2 block text-sm font-medium text-[#F2F1EB]">
                موعد التسليم المتوقع <span className="text-xs font-normal text-[#92958C]">(اختياري)</span>
              </label>
              <input
                id="delivery-date"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-[#30352E] bg-[#111311] px-4 py-2.5 text-sm text-[#F2F1EB] transition-colors [color-scheme:dark] focus:border-[#B8D96B] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Formatted Message Preview */}
          <div className="rounded-xl border border-[#30352E] bg-[#111311] p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#92958C]">معاينة رسالة WhatsApp</span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8D96B] transition-opacity hover:opacity-80"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>نسخ الرسالة</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-[1.85] text-[#C7C8BE]">
              {formattedMessage}
            </pre>
          </div>

          {/* Config notice when WhatsApp number is not yet entered in site.ts */}
          {!numberConfigured && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#30352E] bg-[#141714] p-3.5 text-xs leading-relaxed text-[#C7C8BE]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B8D96B]" strokeWidth={1.75} />
              <p>
                سيُفتح تطبيق WhatsApp مع الرسالة جاهزة لاختيار جهة الاتصال أو الإرسال. لإضافة رقمك الدولي مباشرة، ضعه داخل{' '}
                <code className="font-code text-[#B8D96B]" dir="ltr">
                  src/config/site.ts
                </code>
                .
              </p>
            </div>
          )}

          {submittedNotice && (
            <div className="flex items-center gap-2 rounded-xl border border-[#B8D96B]/50 bg-[#B8D96B]/10 p-3.5 text-xs font-medium text-[#B8D96B]">
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>تم تجهيز رسالتك وفتح رابط WhatsApp. يمكنك أيضاً نسخ الرسالة بالأعلى عند الحاجة.</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] rounded-xl border border-[#30352E] bg-[#111311] px-5 py-2.5 text-sm font-medium text-[#C7C8BE] transition-colors hover:border-[#464E43] hover:text-[#F2F1EB]"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#B8D96B] px-6 py-2.5 text-sm font-bold text-[#111311] transition-colors hover:bg-[#c8e484]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              <span>إرسال عبر WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
