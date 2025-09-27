import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut eligendi iusto rerum sit molestiae omnis delectus dicta, fugiat nobis eum distinctio necessitatibus fugit placeat perferendis nisi. Nihil sint velit illo tenetur! Dicta, voluptas harum? Blanditiis, exercitationem incidunt. Ullam quasi explicabo, harum sequi possimus, similique ipsam vitae libero ipsum exercitationem ex eius error quod voluptas asperiores.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, dolorum esse? Repellendus quae repudiandae eveniet error sapiente veritatis commodi eligendi fuga quaerat eos a architecto, hic sit beatae inventore adipisci? Cum itaque quaerat natus sit vitae, impedit dolores possimus facere, fugit excepturi animi doloribus fugiat ipsam expedita, adipisci corporis eum.</p>

          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, blanditiis? Excepturi ipsum impedit adipisci ullam aliquid, corporis quidem sequi, omnis accusamus, repellat qui illo ab illum praesentium repellendus? Tempora, impedit?</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'}  text2={'CHOOSE US'}/>
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className= 'border border-gray-200 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance : </b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repudiandae cupiditate voluptates commodi saepe blanditiis laudantium beatae minima earum nisi? Cum!</p>
        </div>
        <div className='border border-gray-200  px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience : </b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repudiandae cupiditate voluptates commodi saepe blanditiis laudantium beatae minima earum nisi? Cum!</p>
        </div>
        <div className='border border-gray-200  px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service : </b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repudiandae cupiditate voluptates commodi saepe blanditiis laudantium beatae minima earum nisi? Cum!</p>
        </div>
      </div>
      
      <NewsletterBox />
    </div>
  )
}

export default About
