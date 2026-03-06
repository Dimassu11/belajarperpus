import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, useForm } from '@inertiajs/react'
import { useState } from 'react'

import PrimaryButton from '@/Components/PrimaryButton'
import SecondaryButton from '@/Components/SecondaryButton'
import DangerButton from '@/Components/DangerButton'
import TextInput from '@/Components/TextInput'
import Modal from '@/Components/Modal'

export default function Books({ auth, books = [] }) {

const [showModal,setShowModal] = useState(false)
const [editingBook,setEditingBook] = useState(null)

const {data,setData,post,put,delete:destroy,reset,processing} = useForm({
judul:"",
penulis:"",
tahun_rilis:"",
thumbnail:"",
stok:"",
deskripsi:""
})

function openCreateModal(){
reset()
setEditingBook(null)
setShowModal(true)
}

function openEditModal(book){

setEditingBook(book)

setData({
judul:book.judul,
penulis:book.penulis,
tahun_rilis:book.tahun_rilis,
thumbnail:book.thumbnail,
stok:book.stok,
deskripsi:book.deskripsi
})

setShowModal(true)

}

function closeModal(){
setShowModal(false)
reset()
setEditingBook(null)
}

function submit(e){
e.preventDefault()

if(editingBook){

put(`/books/${editingBook.id}`,{
onSuccess:closeModal
})

}else{

post('/books',{
onSuccess:closeModal
})

}
}

function deleteBook(id){

if(confirm("Hapus buku ini?")){
destroy(`/books/${id}`)
}

}

return(

<AuthenticatedLayout user={auth.user}>
<Head title="Books"/>

<div className="p-6">

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
Daftar Buku
</h1>

<PrimaryButton onClick={() => setShowModal(true)}>
Tambah Buku
</PrimaryButton>

</div>

<div className="bg-white shadow rounded">

<table className="w-full">

<thead className="bg-gray-100">

<tr>
<th className="p-3">Thumbnail</th>
<th className="p-3">Judul</th>
<th className="p-3">Penulis</th>
<th className="p-3">Tahun</th>
<th className="p-3">Stok</th>
<th className="p-3">Aksi</th>
</tr>

</thead>

<tbody>

{books.length === 0 && (
<tr>
<td colSpan="6" className="p-4 text-center">
Belum ada buku
</td>
</tr>
)}

{books.map(book=>(
<tr key={book.id} className="border-t">

<td className="p-3">
<img src={book.thumbnail} className="w-16 h-20 object-cover rounded"/>
</td>

<td className="p-3">{book.judul}</td>
<td className="p-3">{book.penulis}</td>
<td className="p-3">{book.tahun_rilis}</td>
<td className="p-3">{book.stok}</td>

<td className="p-3">

<div className="flex justify-center gap-3">

<button
onClick={()=>openEditModal(book)}
className="bg-yellow-400 px-3 py-1 rounded"
>
Edit
</button>

<DangerButton
onClick={()=>deleteBook(book.id)}
>
Delete
</DangerButton>

</div>

</td>

</tr>
))}

</tbody>

</table>

</div>

{showModal && (

<Modal show={showModal} onClose={() => setShowModal(false)}>

<h2 className="text-xl font-bold mb-4">

{editingBook ? "Edit Buku" : "Tambah Buku"}

</h2>

<form onSubmit={submit} className="space-y-3">

<TextInput
placeholder="Judul"
value={data.judul}
onChange={(e)=>setData("judul",e.target.value)}
/>

<TextInput
placeholder="Penulis"
value={data.penulis}
onChange={(e)=>setData("penulis",e.target.value)}
/>

<TextInput
type="number"
placeholder="Tahun Rilis"
value={data.tahun_rilis}
onChange={(e)=>setData("tahun_rilis",e.target.value)}
/>

<TextInput
placeholder="URL Thumbnail"
value={data.thumbnail}
onChange={(e)=>setData("thumbnail",e.target.value)}
/>

<TextInput
type="number"
placeholder="Stok"
value={data.stok}
onChange={(e)=>setData("stok",e.target.value)}
/>

<textarea
className="w-full border p-2 rounded"
placeholder="Deskripsi"
value={data.deskripsi}
onChange={(e)=>setData("deskripsi",e.target.value)}
/>

<div className="flex justify-end gap-2 pt-4">

<SecondaryButton onClick={() => setShowModal(false)}>
Batal
</SecondaryButton>

<PrimaryButton type="submit" disabled={processing}>

{editingBook ? "Save" : "Add"}

</PrimaryButton>

</div>

</form>

</Modal>

)}

</div>

</AuthenticatedLayout>

)

}