import React, { useState } from 'react'

function Search() {
    const products = [
            {
                id: 1,
                name: "Iphone 11 Pro Max",
                price: 1200,
                quantity: 12,
            },
            {
                id: 2,
                name: "Iphone 12 Pro Max",
                price: 1300,
                quantity: 10,
            },
            {
                id: 3,
                name: "Iphone 6 Plus",
                price: 600,
                quantity: 5,
            },
            {
                id: 4,
                name: "Iphone 13 Pro",
                price: 1500,
                quantity: 8,
            },
            {
                id: 5,
                name: "Iphone 14 Pro Max",
                price: 1700,
                quantity: 6,
            },
            {
                id: 6,
                name: "Samsung Galaxy S22",
                price: 1100,
                quantity: 9,
            },
            {
                id: 7,
                name: "Samsung Galaxy S23 Ultra",
                price: 1600,
                quantity: 4,
            },
            {
                id: 8,
                name: "Xiaomi Mi 11",
                price: 900,
                quantity: 15,
            },
            {
                id: 9,
                name: "Oppo Reno 8",
                price: 750,
                quantity: 11,
            },
            {
                id: 10,
                name: "Google Pixel 7",
                price: 1000,
                quantity: 7,
            },
        ];


    const [ search, setSearch ] = useState("");

    const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
 
    return (
        <div className='w-5xl bg-gray-100 p-5'>
            <input type="text" onChange={(pro) => {setSearch(pro.target.value)}} className='border px-5 py-2 w-2xl rounded-full my-5' placeholder='Search products here...'/>
            {filtered.map((item) => (
                <ul key={item.id} className='flex justify-between px-5 py-2 bg-amber-50 mb-2'>
                    <p>{item.id}</p>
                    <p>{item.name}</p>
                    <p>{item.price}</p>
                    <p>{item.quantity}</p>
                </ul>
            ))}
        </div>
    )
}

export default Search