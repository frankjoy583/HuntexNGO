import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ServiceCard from '../components/ServiceCard';
import '../styles/site.css';

const Services = () => {
    const [searchParams] = useSearchParams();
    const [categories, setCategories] = useState([]);
    const [services, setServices] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        const category = searchParams.get('category');
        if (category) {
            setSelectedCategory(category);
            fetchServicesByCategory(category);
        } else {
            fetchAllServices();
        }
        fetchCategories();
    }, [searchParams]);

    const fetchCategories = async () => {
        try {
            const response = await axios.get('/api/services/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchAllServices = async () => {
        try {
            const response = await axios.get('/api/services');
            setServices(response.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        }
    };

    const fetchServicesByCategory = async (category) => {
        try {
            const response = await axios.get(`/api/services/category/${category}`);
            setServices(response.data);
        } catch (error) {
            console.error('Error fetching services by category:', error);
        }
    };

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">Browse Services</h1>
                
                <div className="mb-6">
                    <h2 className="section-title">Filter by Category</h2>
                    <div className="category-filter">
                        <button onClick={() => { setSelectedCategory(''); fetchAllServices(); }} className={`category-button ${!selectedCategory ? 'is-active' : ''}`}>All</button>
                        {categories.map((category) => (
                            <button key={category._id} onClick={() => { setSelectedCategory(category._id); fetchServicesByCategory(category._id); }} className={`category-button ${selectedCategory === category._id ? 'is-active' : ''}`}>
                                {category._id.charAt(0).toUpperCase() + category._id.slice(1)} ({category.count})
                            </button>
                        ))}
                    </div>
                </div>

                <div className="services-grid">
                    {services.map((service) => <ServiceCard key={service._id} service={service} />)}
                </div>
            </div>
        </div>
    );
};

export default Services;