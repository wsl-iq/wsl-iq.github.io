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
      'مرحباً،',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:max-h-[92vh] sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <p className="font-en text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
              WhatsApp Project Booking
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 text-2xl font-bold text-[var(--text-primary)]"
            >
              احجز مشروعك
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              املأ تفاصيل المشروع وسأجهّز لك رسالة WhatsApp منظمة ومباشرة.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة الحجز"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="client-name" className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              الاسم الكامل <span className="text-[var(--accent-primary)]">*</span>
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
              placeholder="مثال: أسمك الكامل "
              className={`min-h-[46px] w-full rounded-xl border bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--input-placeholder)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none ${
                errors.clientName ? 'border-[var(--error-border)]' : 'border-[var(--border-subtle)]'
              }`}
              required
            />
            {errors.clientName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--error-text)]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{errors.clientName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="project-type" className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              نوع المشروع <span className="text-[var(--accent-primary)]">*</span>
            </label>
            <ProjectTypeSelect
              id="project-type"
              value={projectType}
              onChange={(nextValue) => setProjectType(nextValue)}
            />
          </div>

          <div>
            <label htmlFor="project-desc" className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              وصف المشروع <span className="text-[var(--accent-primary)]">*</span>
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
              className={`w-full rounded-xl border bg-[var(--bg-primary)] px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder-[var(--input-placeholder)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none ${
                errors.description ? 'border-[var(--error-border)]' : 'border-[var(--border-subtle)]'
              }`}
              required
            />
            {errors.description && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--error-text)]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{errors.description}</span>
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="project-budget" className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                الميزانية التقديرية <span className="text-xs font-normal text-[var(--text-secondary)]">(اختياري)</span>
              </label>
              <input
                id="project-budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="مثال: 500$ أو قابل للاتفاق"
                className="min-h-[46px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--input-placeholder)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="delivery-date" className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                موعد التسليم المتوقع <span className="text-xs font-normal text-[var(--text-secondary)]">(اختياري)</span>
              </label>
              <input
                id="delivery-date"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Formatted Message Preview */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[var(--text-secondary)]">معاينة رسالة WhatsApp</span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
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
            <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-[1.85] text-[var(--accent-secondary)]">
              {formattedMessage}
            </pre>
          </div>

          {!numberConfigured && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--accent-secondary)]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" strokeWidth={1.75} />
              <p>
                سيُفتح تطبيق WhatsApp مع الرسالة جاهزة لاختيار جهة الاتصال أو الإرسال. لإضافة رقمك الدولي مباشرة، ضعه داخل{' '}
                <code className="font-code text-[var(--accent-primary)]" dir="ltr">
                  src/config/site.ts
                </code>
                .
              </p>
            </div>
          )}

          {submittedNotice && (
            <div className="flex items-center gap-2 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-soft)] p-3.5 text-xs font-medium text-[var(--accent-primary)]">
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>تم تجهيز رسالتك وفتح رابط WhatsApp. يمكنك أيضاً نسخ الرسالة بالأعلى عند الحاجة.</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-bold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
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
