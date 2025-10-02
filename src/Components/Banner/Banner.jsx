import React from 'react';
import bannerLeftImage from '/vector1.png'
import bannerRightImage from '/right-part.png'

const Banner = ({ticket,resolved}) => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-y-5 md:gap-y-0 md:gap-x-5 pt-20 mx-5 md:mx-10'>
            <div className='flex  items-center space-x-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-md'>
                <div>
                    <img src={bannerLeftImage} alt="banner"/>
                </div>
                <div className='text-white space-y-2 text-center'>
                    <p className='text-2xl'>In&#8209;Progress</p>
                    <h1 className='font-bold text-6xl'>{ticket.length}</h1>

                </div>
                <div>
                    <img src={bannerRightImage} alt="banner"/>
                </div>

            </div>
            <div className='rounded-md flex  items-center bg-gradient-to-r from-[#54CF68] to-[#00827A]'>
                <div>
                    <img src={bannerLeftImage} alt="banner"/>
                </div>
                <div className='text-white gap-x-2 text-center'>
                    <p className='text-2xl'>Resolved</p>
                    <h1 className='font-bold text-6xl'>{resolved.length}</h1>

                </div>
                <div>
                    <img src={bannerRightImage} alt="banner"/>
                </div>

            </div>

        </div>
    );
};

export default Banner;