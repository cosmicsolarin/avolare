import Image from 'next/image'
import React from 'react'

export const Logo = () => (
  <a className="flex items-center gap-3 text-primary rounded-full" href="/">
    <Image src={'/logo.jpeg'} className="rounded-full" height={45} width={45} alt="logo" />{' '}
  </a>
)
