import React from "react";
import './Testimonial.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css/pagination'
import 'swiper/css'

function Testimonial(){
    const clients=[
        {
            review: '" Nebulearn has completely transformed my learning experience. The gamified approach keeps me engaged and motivated to learn. "',
            student: 'Jamal Abdulwahab',
            institution: 'Abdelhamide Mehri'
        }, 
        {
            review: '" I highly recommend Nebulearn to all computer science students. It\'s an excellent platform for enhancing your skills and knowledge. "',
            student: 'Dounia Saidi',
            institution: 'Houwari Boumediene'
        },
        {
            review: '" Nabulearn has changed the way I approach studying. Learning computer science has never been this enjoyable! "',
            student: 'Brahim Bouabid',
            institution: 'Badji Mokhtar'
        },
        {
            review: '" I feel like playing a game while learning computer science with Nabulearn! The interactive challenges are so engaging and make me really excited to learn. "',
            student: 'Chaima Bouhlel',
            institution: 'Ahmed Tidjani'
        }
    ]
    return(
        <div className="testimonial" id='Testimonials'>
            <div className="t-heading">
                <span>What Students Say</span>
                <span>Read testimonials from our satisfied students</span>
            </div>

            <Swiper 
            modules={[Autoplay, Pagination]}
            centeredSlides={true}
            loop={true}
            slidesPerView={1}
            pagination={{clickable: true}} 
            autoplay={{ delay: 3000 }}
            speed={1000}
            >
                {clients.map((client, i)=>{
                    return(
                        <SwiperSlide key={i}>
                            <div className="card-test">
                                <span>{client.review}</span>
                                <span>{client.student}</span>
                                <span>{client.institution}</span>
                            </div> 
                        </SwiperSlide>
                    )
                })}
            </Swiper>
        </div>
    )
}
export default Testimonial