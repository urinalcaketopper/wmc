import React from 'react';

const ImageDisplay = ({ sections, activeImage }) => {
    return (
        <div className="hidden lg:block sticky top-0 h-screen w-full">
            <div className="flex items-center justify-center h-full p-8">
                <div className="relative w-full h-full max-h-[80vh] aspect-square rounded-xl shadow-2xl overflow-hidden">
                    {sections.map((section) => (
                        <img
                            key={section.id}
                            src={section.imageUrl}
                            alt={section.title}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${activeImage === section.imageUrl ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImageDisplay;
