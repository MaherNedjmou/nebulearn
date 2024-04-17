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
            student: 'Jamal Oucherif',
        }, 
        {
            review: '" I highly recommend Nebulearn to all computer science students. It\'s an excellent platform for enhancing your skills and knowledge. "',
            student: 'Dounia Saidi',
        },
        {
            review: '" Nabulearn has changed the way I approach studying. Learning computer science has never been this enjoyable! "',
            student: 'Brahim Bouabid',
        },
        {
            review: '" I feel like playing a game while learning computer science with Nabulearn! The interactive challenges are so engaging and make me really excited to learn. "',
            student: 'Chaima Bouhlel',
        },
        {
            review: '" I love the Nebulearn platform. Best platform to learn computer science. "',        
            student: 'Abdelrahman Laouen',
        }
    ]
    return(
        <div className="testimonial" id='Testimonials'>
            <div className="t-heading">
                <span>What Students Say</span>
                <span>Read testimonials from our satisfied students in social media</span>
                <div className="blur1"></div>
                <div className="blur2"></div>
            </div>

            <Swiper 
            modules={[Autoplay, Pagination]}
            centeredSlides={false}
            loop={true}
            slidesPerView={3}
            pagination={{clickable: true}} 
            autoplay={{ delay: 3000 }}
            speed={1000}
            spaceBetween={30}
            >
                {clients.map((client, i)=>{
                    return(
                        <SwiperSlide key={i}>
                            <div className="card-test">
                                <span>{client.student}</span>
                                <span>{client.review}</span>
                            </div> 
                        </SwiperSlide>
                    )
                })}
            </Swiper>
        </div>
    )
}
export default Testimonial