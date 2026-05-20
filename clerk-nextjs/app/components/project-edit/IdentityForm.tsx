
'use client';
import { ChevronDown } from 'lucide-react';
import { Country, City } from 'country-state-city';
import { useEffect, useState } from 'react';

export default function IdentityForm({ form, updateForm, errors }: any) {
  // Get all countries
  const allCountries = Country.getAllCountries();

  // State to hold cities of the selected country
  const [cities, setCities] = useState<any[]>([]);

  // Find the selected country object
  const selectedCountry = allCountries.find(
    (c) => c.name === form.country
  );

  useEffect(() => {
    if (selectedCountry) {
      // Fetch cities for selected country
      const countryCities = City.getCitiesOfCountry(
        selectedCountry.isoCode
      );

      setCities(countryCities || []);
    } else {
      setCities([]);
    }
  }, [form.country, selectedCountry]);

  const handleCountryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const countryName = e.target.value;

    updateForm({
      country: countryName,
      city: '', // Reset city when country changes
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-[14px] font-bold text-[#1E293B]">
        Identity and Scope
      </h2>

      <div className="space-y-4">

        {/* Project Name */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            Project Name *
          </label>

          <input
            className={`w-full h-[45px] border ${
              errors?.project_name
                ? 'border-red-500'
                : 'border-[#DFE4EA]'
            } rounded-lg px-4 text-[14px]`}
            placeholder="Project Name"
            value={form.project_name}
            onChange={(e) =>
              updateForm({ project_name: e.target.value })
            }
          />

          {errors?.project_name ? (
            <p className="text-red-500 text-[12px] font-medium">
              {errors.project_name}
            </p>
          ) : (
            <p className="text-[12px] text-[#8899A8]">
              (minimum 10 characters)
            </p>
          )}
        </div>

        {/* Country */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            Country *
          </label>

          <div className="relative">
            <select
              className={`w-full h-[45px] border ${
                errors?.country
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-4 text-[14px] appearance-none bg-white`}
              value={form.country}
              onChange={handleCountryChange}
            >
              <option value="">Select Country</option>

              {allCountries.map((country) => (
                <option
                  key={country.isoCode}
                  value={country.name}
                >
                  {country.name}
                </option>
              ))}
            </select>

            <ChevronDown
              className="absolute right-4 top-3 text-[#8899A8] pointer-events-none"
              size={18}
            />
          </div>

          {errors?.country && (
            <p className="text-red-500 text-[12px] font-medium">
              {errors.country}
            </p>
          )}
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            City *
          </label>

          <div className="relative">
            <select
              disabled={!form.country}
              className={`w-full h-[45px] border ${
                errors?.city
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-4 text-[14px] appearance-none bg-white disabled:bg-slate-50 disabled:cursor-not-allowed`}
              value={form.city}
              onChange={(e) =>
                updateForm({ city: e.target.value })
              }
            >
              <option value="">
                {form.country
                  ? 'Select City'
                  : 'Choose a country first'}
              </option>

              {cities.map((city) => (
                <option
                  key={`${city.name}-${city.latitude}`}
                  value={city.name}
                >
                  {city.name}
                </option>
              ))}
            </select>

            <ChevronDown
              className="absolute right-4 top-3 text-[#8899A8] pointer-events-none"
              size={18}
            />
          </div>

          {errors?.city && (
            <p className="text-red-500 text-[12px] font-medium">
              {errors.city}
            </p>
          )}
        </div>

        {/* Site Address */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            Site Address *
          </label>

          <input
            className={`w-full h-[45px] border ${
              errors?.address
                ? 'border-red-500'
                : 'border-[#DFE4EA]'
            } rounded-lg px-4 text-[14px]`}
            placeholder="Address"
            value={form.address}
            onChange={(e) =>
              updateForm({ address: e.target.value })
            }
          />

          {errors?.address && (
            <p className="text-red-500 text-[12px] font-medium">
              {errors.address}
            </p>
          )}
        </div>

        {/* Scope of Work */}
        <div className="space-y-1.5 pt-2">
          <label className="text-[14px] font-medium text-[#11181C]">
            Scope Of Work *
          </label>

          <textarea
            className={`w-full min-h-[143px] border ${
              errors?.scope_of_work
                ? 'border-red-500'
                : 'border-[#DFE4EA]'
            } rounded-lg p-4 text-[14px] text-slate-700`}
            placeholder="Describe the scope..."
            value={form.scope_of_work}
            onChange={(e) =>
              updateForm({
                scope_of_work: e.target.value,
              })
            }
          />

          {errors?.scope_of_work && (
            <p className="text-red-500 text-[12px] font-medium">
              {errors.scope_of_work}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}