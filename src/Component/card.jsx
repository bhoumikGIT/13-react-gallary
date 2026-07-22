export const Card = (prop) => {
    return(
        <>
             <a href={prop.e.url} target='_blank'>
        <div id={prop.id} className='rounded-2xl overflow-auto h-50 w-50'>
        <img 
        className='h-full object-cover w-full'
        src={prop.e.download_url} 
        alt="IMG" />
      </div>
      <div>
        <h1 className='text-center p-1 font-bold text-sm'>{prop.e.author}</h1>
      </div>
        </a>
        </>
    )
}