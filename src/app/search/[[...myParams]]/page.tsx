import React from 'react'

export default function Dynamicsearch(props:any) {
    console.log(props)
    const myParams:string[]=props.params.searchParams;
    const category = myParams[0];
    const group = myParams[1];
  return (
    <div>Dynamicsearch:{category}</div>
  )
}
