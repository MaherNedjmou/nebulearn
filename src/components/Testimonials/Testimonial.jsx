import React from "react";
import './Testimonial.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css/pagination'
import 'swiper/css'

function Testimonial(){
    const clients=[
        {
            review: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, in eius neque id quaerat, tempore enim non blanditiis voluptas consequatur accusamus ea atque repellat voluptatum tempora illum nemo natus aspernatur.'
        }, 
        {
            review: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, in eius neque id quaerat, tempore enim non blanditiis voluptas consequatur accusamus ea atque repellat voluptatum tempora illum nemo natus aspernatur.'
        },
        {
            review: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, in eius neque id quaerat, tempore enim non blanditiis voluptas consequatur accusamus ea atque repellat voluptatum tempora illum nemo natus aspernatur.'
        },
        {
            review: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, in eius neque id quaerat, tempore enim non blanditiis voluptas consequatur accusamus ea atque repellat voluptatum tempora illum nemo natus aspernatur.'
        }
    ]
    return(
        <div className="testimonial" id='Testimonials'>
            <div className="t-heading">
                <span>Clients always get </span>
                <span>Exceptional Work </span>
                <span>from me...</span>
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
                            <div className="test">
                                <img src={client.img} alt="" />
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