import React from 'react';
import { Medicine } from '../../types/pharmacy';
import { AlertTriangle, Trash2, X, Undo2 } from 'lucide-react';
import { usePharmacy } from '../../context/PharmacyContext';

interface DeleteMedicineModalProps {
  medicine: Medicine | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteMedicineModal: React.FC<DeleteMedicineModalProps> = ({
  medicine,
  isOpen,
  onClose,
  onConfirm
}) => {
  if (!isOpen || !medicine) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4 animate-in fade-in-50 duration-150">
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon & Title */}
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-base sm:text-lg leading-tight">
              Hapus Data Obat?
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Data akan dihapus dari katalog publik dan sistem apotek.
            </p>
          </div>
        </div>

        {/* Item Preview Box */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center gap-3">
          <img
            src={medicine.image}
            alt={medicine.name}
            className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-200 p-1 shrink-0"
          />
          <div className="min-w-0">
            <h4 className="font-extrabold text-slate-900 text-sm truncate">
              {medicine.name}
            </h4>
            <p className="text-[11px] text-slate-500">
              {medicine.category} • {medicine.dosage}
            </p>
            <p className="text-[10px] text-slate-400 font-mono">
              BPOM: {medicine.bpomNumber}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Batal (Simpan Data)
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Ya, Hapus Obat</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface BulkDeleteModalProps {
  count: number;
  sampleNames: string[];
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const BulkDeleteModal: React.FC<BulkDeleteModalProps> = ({
  count,
  sampleNames,
  isOpen,
  onClose,
  onConfirm
}) => {
  if (!isOpen || count === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4 animate-in fade-in-50 duration-150">
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <Trash2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-base sm:text-lg leading-tight">
              Hapus {count} Obat Terpilih?
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Tindakan ini akan menghapus semua obat yang telah dicentang sekaligus.
            </p>
          </div>
        </div>

        {/* Preview List */}
        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5 max-h-36 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-400 uppercase">
            Daftar Obat yang akan dihapus:
          </div>
          {sampleNames.slice(0, 5).map((name, i) => (
            <p key={i} className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="truncate">{name}</span>
            </p>
          ))}
          {sampleNames.length > 5 && (
            <p className="text-[11px] text-slate-400 italic">
              ...dan {sampleNames.length - 5} obat lainnya.
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            Ya, Hapus {count} Obat
          </button>
        </div>
      </div>
    </div>
  );
};

interface GenericDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  itemName: string;
  itemSubtitle?: string;
  description?: string;
  confirmButtonText?: string;
}

export const GenericDeleteModal: React.FC<GenericDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  itemName,
  itemSubtitle,
  description = 'Data akan dihapus dari sistem apotek.',
  confirmButtonText = 'Hapus'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4 animate-in fade-in-50 duration-150">
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-base sm:text-lg leading-tight">
              {title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {description}
            </p>
          </div>
        </div>

        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <h4 className="font-extrabold text-slate-900 text-sm truncate">
            {itemName}
          </h4>
          {itemSubtitle && (
            <p className="text-[11px] text-slate-500 mt-0.5">
              {itemSubtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>{confirmButtonText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface GenericBulkDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  count: number;
  entityName: string;
  sampleNames: string[];
}

export const GenericBulkDeleteModal: React.FC<GenericBulkDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  count,
  entityName,
  sampleNames
}) => {
  if (!isOpen || count === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4 animate-in fade-in-50 duration-150">
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <Trash2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-base sm:text-lg leading-tight">
              Hapus {count} {entityName} Terpilih?
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Tindakan ini akan menghapus semua {entityName.toLowerCase()} yang dipilih sekaligus.
            </p>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5 max-h-36 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-400 uppercase">
            Daftar {entityName} yang akan dihapus:
          </div>
          {sampleNames.slice(0, 5).map((name, i) => (
            <p key={i} className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="truncate">{name}</span>
            </p>
          ))}
          {sampleNames.length > 5 && (
            <p className="text-[11px] text-slate-400 italic">
              ...dan {sampleNames.length - 5} item lainnya.
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            Ya, Hapus {count} Item
          </button>
        </div>
      </div>
    </div>
  );
};

export const FloatingUndoToast: React.FC = () => {
  const { undoToast, dismissUndoToast } = usePharmacy();

  if (!undoToast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-between gap-3 animate-in slide-in-from-bottom-5 duration-200">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <p className="text-xs font-semibold truncate text-slate-100">
          {undoToast.message}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => {
            undoToast.onUndo();
            dismissUndoToast();
          }}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-black text-xs transition-colors cursor-pointer shadow-xs"
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span>Urungkan</span>
        </button>

        <button
          onClick={dismissUndoToast}
          className="p-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
