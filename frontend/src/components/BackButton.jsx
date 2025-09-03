import React from 'react';
import { Link } from 'react-router-dom';
import { BsArrowLeft } from 'react-icons/bs';

const BackButton = ({ destination = '/' }) => {
    return (
        <div className="flex">
            <Link
                to={destination}
                className="flex items-center justify-center 
                           bg-sky-700 dark:bg-sky-600 
                           hover:bg-sky-800 dark:hover:bg-sky-700 
                           text-white px-4 py-2 rounded-lg transition 
                           w-full max-w-xs"
            >
                <BsArrowLeft className="text-2xl" />
                <span className="ml-2 font-medium">Back</span>
            </Link>
        </div>
    );
};

export default BackButton;
