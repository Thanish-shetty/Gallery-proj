import React from 'react'

const Card = (props) => {
    //console.log(props)
  return (
    <div>
        <a href={props.ele.url} target='_blank'>
       <div className='h-40 w-44 '>
        <img className='h-full w-full object-cover overflow-hidden rounded-xl' src={props.ele.download_url} alt='' />
    </div>
       <h2>By:{props.ele.author}</h2>
    </a>
    </div>
  )
}

export default Card