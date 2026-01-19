
import React from 'react';
import { NutritionData } from '../types';

interface NutritionFormProps {
  data: NutritionData;
  onChange: (data: NutritionData) => void;
}

const NutritionForm: React.FC<NutritionFormProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      [name]: parseFloat(value) || 0
    });
  };

  const inputClasses = "w-full p-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-700 font-medium placeholder:text-slate-300";
  const labelClasses = "text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="flex flex-col">
        <label className={labelClasses}>Calories</label>
        <input
          type="number"
          name="calories"
          value={data.calories || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="0 kcal"
        />
      </div>
      <div className="flex flex-col">
        <label className={labelClasses}>Protein</label>
        <input
          type="number"
          name="protein"
          value={data.protein || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="0 g"
        />
      </div>
      <div className="flex flex-col">
        <label className={labelClasses}>Carbs</label>
        <input
          type="number"
          name="carbs"
          value={data.carbs || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="0 g"
        />
      </div>
      <div className="flex flex-col">
        <label className={labelClasses}>Fat</label>
        <input
          type="number"
          name="fat"
          value={data.fat || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="0 g"
        />
      </div>
      <div className="flex flex-col">
        <label className={labelClasses}>Fiber</label>
        <input
          type="number"
          name="fiber"
          value={data.fiber || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="Optional"
        />
      </div>
      <div className="flex flex-col">
        <label className={labelClasses}>Sugar</label>
        <input
          type="number"
          name="sugar"
          value={data.sugar || ''}
          onChange={handleChange}
          className={inputClasses}
          placeholder="Optional"
        />
      </div>
    </div>
  );
};

export default NutritionForm;
