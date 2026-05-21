'use client';
import { ChevronDown } from 'lucide-react';
import { Country, City } from 'country-state-city';
import { useEffect, useState, useMemo } from 'react';

export default function IdentityForm({ form, updateForm, errors }: any) {
<<<<<<< HEAD
  const allCountries = useMemo(() => Country.getAllCountries(), []);
  
  const [cities, setCities] = useState<any[]>([]);

  const selectedCountry = useMemo(() => {
    if (!form?.country) return null;
    return allCountries.find(
      (c) => c.name.toLowerCase().trim() === form.country.toLowerCase().trim()
    );
  }, [form?.country, allCountries]);
=======
  const allCountries = Country.getAllCountries();
  const [cities, setCities] = useState<any[]>([]);

  const selectedCountry = allCountries.find((c) => c.name === form.country);
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411

  useEffect(() => {
    if (selectedCountry) {
      const countryCities = City.getCitiesOfCountry(selectedCountry.isoCode);
      setCities(countryCities || []);
    } else {
      setCities([]);
    }
  }, [selectedCountry]);

<<<<<<< HEAD
  const isCountryInList = useMemo(() => 
    allCountries.some(c => c.name === form?.country), 
  [allCountries, form?.country]);
=======
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryName = e.target.value;
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411

  const isCityInList = useMemo(() => 
    cities.some(c => c.name === form?.city), 
  [cities, form?.city]);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateForm({
<<<<<<< HEAD
      country: e.target.value,
=======
      country: countryName,
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
      city: '',
    });
  };

  if (!form) return null;

  return (
    <div className="space-y-6 w-full max-w-md" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Project Name *</label>
          <input
<<<<<<< HEAD
            className={`w-full h-[45px] border ${errors?.project_name ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg px-4 text-[14px] outline-none focus:border-[#0B2D72]`}
            placeholder="Project Name"
            value={form.project_name || ''}
=======
            className={`w-full h-[45px] border ${
              errors?.project_name ? 'border-red-500' : 'border-[#DFE4EA]'
            } rounded-lg px-4 text-[14px]`}
            placeholder="Project Name"
            value={form.project_name}
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
            onChange={(e) => updateForm({ project_name: e.target.value })}
          />
          {errors?.project_name ? (
            <p className="text-red-500 text-[12px]">{errors.project_name}</p>
          ) : (
            <p className="text-[12px] text-[#8F8F8F]">(minimum 10 characters)</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Country *</label>
          <div className="relative">
            <select
<<<<<<< HEAD
              className={`w-full h-[45px] border ${errors?.country ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg px-4 text-[14px] appearance-none bg-white outline-none focus:border-[#0B2D72]`}
              value={form.country || ''}
=======
              className={`w-full h-[45px] border ${
                errors?.country ? 'border-red-500' : 'border-[#DFE4EA]'
              } rounded-lg px-4 text-[14px] appearance-none bg-white`}
              value={form.country}
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
              onChange={handleCountryChange}
            >
              <option value="">Select Country</option>
              
              {form.country && !isCountryInList && (
                <option value={form.country}>{form.country}</option>
              )}

              {allCountries.map((country) => (
                <option key={country.isoCode} value={country.name}>
                  {country.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-3.5 text-[#8899A8] pointer-events-none" size={16} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">City *</label>
          <div className="relative">
            <select
              disabled={!form.country}
<<<<<<< HEAD
              className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] appearance-none bg-white disabled:bg-slate-50 outline-none focus:border-[#0B2D72]"
              value={form.city || ''}
              onChange={(e) => updateForm({ city: e.target.value })}
            >
              <option value="">{form.country ? 'Select City' : 'Choose a country first'}</option>
              
              {form.city && !isCityInList && (
                <option value={form.city}>{form.city}</option>
              )}

              {cities.map((city, idx) => (
                <option key={`${city.name}-${idx}`} value={city.name}>
=======
              className={`w-full h-[45px] border ${
                errors?.city ? 'border-red-500' : 'border-[#DFE4EA]'
              } rounded-lg px-4 text-[14px] appearance-none bg-white disabled:bg-slate-50 disabled:cursor-not-allowed`}
              value={form.city}
              onChange={(e) => updateForm({ city: e.target.value })}
            >
              <option value="">
                {form.country ? 'Select City' : 'Choose a country first'}
              </option>

              {cities.map((city) => (
                <option key={`${city.name}-${city.latitude}`} value={city.name}>
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
                  {city.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-3.5 text-[#8899A8] pointer-events-none" size={16} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Site Address *</label>
          <input
<<<<<<< HEAD
            className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] outline-none"
            placeholder="Address"
            value={form.site_address || ''}
            onChange={(e) => updateForm({ site_address: e.target.value })}
=======
            className={`w-full h-[45px] border ${
              errors?.address ? 'border-red-500' : 'border-[#DFE4EA]'
            } rounded-lg px-4 text-[14px]`}
            placeholder="Address"
            value={form.address}
            onChange={(e) => updateForm({ address: e.target.value })}
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
          />
        </div>

        <div className="space-y-1.5 pt-2">
          <label className="text-[14px] font-medium text-[#11181C]">Scope Of Work *</label>
          <textarea
<<<<<<< HEAD
            className="w-full min-h-[143px] border border-[#DFE4EA] rounded-lg p-4 text-[14px] outline-none text-slate-700"
            placeholder="Describe the scope..."
            value={form.scope_of_work || ''}
=======
            className={`w-full min-h-[143px] border ${
              errors?.scope_of_work ? 'border-red-500' : 'border-[#DFE4EA]'
            } rounded-lg p-4 text-[14px] text-slate-700`}
            placeholder="Describe the scope..."
            value={form.scope_of_work}
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
            onChange={(e) => updateForm({ scope_of_work: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
