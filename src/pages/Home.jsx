import React, { useState, useEffect, useMemo } from 'react';
import { fetchCompanies } from '../services/api';
import CompanyTable from '../components/CompanyTable';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import { Loader2, AlertCircle } from 'lucide-react';

const Home = () => {
    const [allCompanies, setAllCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter States
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('');

    // Sorting State
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Fetch Data
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const data = await fetchCompanies();
                setAllCompanies(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Unique Lists for Dropdowns
    const locations = useMemo(() => [...new Set(allCompanies.map(c => c.location))].sort(), [allCompanies]);
    const industries = useMemo(() => [...new Set(allCompanies.map(c => c.industry))].sort(), [allCompanies]);

    // Handle Sort
    const handleSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    // Filter & Sort Logic
    const processedCompanies = useMemo(() => {
        let filtered = [...allCompanies];

        // Search Filter
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            filtered = filtered.filter(c =>
                c.name.toLowerCase().includes(lowerTerm)
            );
        }

        // Location Filter
        if (selectedLocation) {
            filtered = filtered.filter(c => c.location === selectedLocation);
        }

        // Industry Filter
        if (selectedIndustry) {
            filtered = filtered.filter(c => c.industry === selectedIndustry);
        }

        // Sorting
        if (sortConfig.key) {
            filtered.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }

        return filtered;
    }, [allCompanies, searchTerm, selectedLocation, selectedIndustry, sortConfig]);

    // Reset pagination when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedLocation, selectedIndustry]);

    // Pagination Logic
    const totalItems = processedCompanies.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const paginatedCompanies = processedCompanies.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-500">
                <Loader2 className="h-10 w-10 animate-spin mb-4 text-primary" />
                <p className="text-lg font-medium">Loading Directory...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-red-500 px-4">
                <AlertCircle className="h-12 w-12 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
                <p className="mb-6 text-center max-w-md text-slate-600">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8 text-center sm:text-left">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Companies Directory
                    </h1>
                    <p className="mt-2 text-lg text-slate-600">
                        Browse and filter through our comprehensive list of partners.
                    </p>
                </div>

                {/* Filters */}
                <Filters
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedLocation={selectedLocation}
                    setSelectedLocation={setSelectedLocation}
                    selectedIndustry={selectedIndustry}
                    setSelectedIndustry={setSelectedIndustry}
                    locations={locations}
                    industries={industries}
                />

                {/* Table */}
                <CompanyTable
                    companies={paginatedCompanies}
                    sortConfig={sortConfig}
                    onSort={handleSort}
                />

                {/* Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                />

            </div>
        </div>
    );
};

export default Home;
