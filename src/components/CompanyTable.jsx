import React from 'react';
import { ArrowUpDown, Users, MapPin, Building2 } from 'lucide-react';

const CompanyTable = ({ companies, sortConfig, onSort }) => {


    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th
                                scope="col"
                                className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors group"
                                onClick={() => onSort('name')}
                            >
                                <div className="flex items-center gap-1">
                                    Company Name
                                    <ArrowUpDown className={`h-4 w-4 transition-colors ${sortConfig.key === 'name' ? 'text-primary' : 'text-slate-400 group-hover:text-slate-600'}`} />
                                </div>
                            </th>

                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4 text-slate-400" />
                                    Location
                                </div>
                            </th>

                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <div className="flex items-center gap-1">
                                    <Building2 className="h-4 w-4 text-slate-400" />
                                    Industry
                                </div>
                            </th>

                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4 text-slate-400" />
                                    Employees
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {companies.length > 0 ? (
                            companies.map((company) => (
                                <tr key={company.id} className="hover:bg-slate-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-primary font-bold text-lg">
                                                    {company.name.charAt(0)}
                                                </div>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-slate-900">{company.name}</div>
                                                <div className="text-xs text-slate-500 md:hidden">{company.industry} • {company.location}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-slate-700">{company.location}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-700">
                                            {company.industry}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                                        {company.employees.toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                                    <p className="text-base font-medium">No companies found</p>
                                    <p className="text-sm mt-1">Try adjusting your search or filters</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompanyTable;
