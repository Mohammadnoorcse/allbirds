import React from 'react'

const Testimonia = () => {
  return (
    <div className='mt-4 w-full p-2'>
        <div className='w-full grid sm:grid-cols-3 gap-4'>
            {/* card */}
            <div className='flex flex-col justify-center gap-5 rounded-2xl bg-white px-5 pt-10 pb-8 md:justify-start md:p-8'>
                <p className='font-mono text-xs tracking-widest uppercase'>Wear All Day Comfort</p>
                <p className='text-xs leading-normal md:text-sm [&_a]:font-medium [&_a]:underline'>Lightweight, bouncy, and wildly comfortable, Allbirds shoes make any outing feel effortless. Slip in, lace up, or slide them on and enjoy the comfy support.</p>

            </div>
            {/* card */}
            <div className='flex flex-col justify-center gap-5 rounded-2xl bg-white px-5 pt-10 pb-8 md:justify-start md:p-8'>
                <p className='font-mono text-xs tracking-widest uppercase'>Sustainability In Every Step</p>
                <p className='text-xs leading-normal md:text-sm [&_a]:font-medium [&_a]:underline'>From materials to transport, we’re working to reduce our carbon footprint to near zero. Holding ourselves accountable and striving for climate goals isn’t a 30-year goal—it’s now.</p>

            </div>
            {/* card */}
            <div className='flex flex-col justify-center gap-5 rounded-2xl bg-white px-5 pt-10 pb-8 md:justify-start md:p-8'>
                <p className='font-mono text-xs tracking-widest uppercase'>Materials From The Earth</p>
                <p className='text-xs leading-normal md:text-sm [&_a]:font-medium [&_a]:underline'>We replace petroleum-based synthetics with natural alternatives wherever we can. Like using wool, tree fiber, and sugarcane. They’re soft, breathable, and better for the planet—win, win, win.</p>

            </div>

        </div>
      
    </div>
  )
}

export default Testimonia
