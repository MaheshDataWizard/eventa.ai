import React from 'react'
import { motion } from 'motion/react'

const Title = ({ title, desc }) => {
  return (
    <>
      <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className='text-3xl sm:text-5xl font-medium'>{title}</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className='max-w-lg text-center tet-gray-500 dark:white/75 pb-6'>{desc}</motion.p>
    </>
  )
}

export default Title