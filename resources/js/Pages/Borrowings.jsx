import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, useForm } from '@inertiajs/react'
import { useState } from 'react'

import PrimaryButton from '@/Components/PrimaryButton'
import SecondaryButton from '@/Components/SecondaryButton'
import DangerButton from '@/Components/DangerButton'
import Modal from '@/Components/Modal'

export default function Borrowings({ auth, borrowings = [], members = [], books = [] }) {

const [showModal,setShowModal] = useState(false)
const [editingBorrowing,setEditingBorrowing] = useState(null)

const {data,setData,post,put,delete:destroy,reset,processing} = useForm({
member_id:"",
book_id:"",
status:"booking",
tanggal_peminjaman:"",
tanggal_pengembalian:""
})

function openCreateModal(){
reset()
setEditingBorrowing(null)
setShowModal(true)
}

function openEditModal(borrowing){

setEditingBorrowing(borrowing)

setData({
member_id:borrowing.member_id,
book_id:borrowing.book_id,
status:borrowing.status,
tanggal_peminjaman:borrowing.tanggal_peminjaman ?? "",
tanggal_pengembalian:borrowing.tanggal_pengembalian ?? ""
})

setShowModal(true)

}

function closeModal(){
setShowModal(false)
reset()
setEditingBorrowing(null)
}

function submit(e){

e.preventDefault()

if(editingBorrowing){

put(`/borrowings/${editingBorrowing.id}`,{
onSuccess:closeModal
})

}else{

post('/borrowings',{
onSuccess:closeModal
})

}

}

function deleteBorrowing(id){

if(confirm("Hapus data peminjaman ini?")){
destroy(`/borrowings/${id}`)
}

}

return(

<AuthenticatedLayout user={auth.user}>

<Head title="Borrowings"/>

<div className="p-6">

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
Daftar Peminjaman
</h1>

<PrimaryButton onClick={openCreateModal}>
Tambah Peminjaman
</PrimaryButton>

</div>


<div className="bg-white shadow rounded overflow-x-auto">

<table className="w-full">

<thead className="bg-gray-100">

<tr>

<th className="p-3">ID</th>
<th className="p-3">Member</th>
<th className="p-3">Buku</th>
<th className="p-3">Status</th>
<th className="p-3">Tanggal Pinjam</th>
<th className="p-3">Tanggal Kembali</th>
<th className="p-3">Aksi</th>

</tr>

</thead>

<tbody>

{borrowings.length === 0 && (

<tr>
<td colSpan="7" className="p-4 text-center">
Belum ada data peminjaman
</td>
</tr>

)}

{borrowings.map(b => (

<tr key={b.id} className="border-t">

<td className="p-3">{b.id}</td>

<td className="p-3">
{b.member?.name}
</td>

<td className="p-3">
{b.book?.judul}
</td>

<td className="p-3">

<span className="px-2 py-1 rounded text-sm bg-gray-200">
{b.status}
</span>

</td>

<td className="p-3">
{b.tanggal_peminjaman}
</td>

<td className="p-3">
{b.tanggal_pengembalian}
</td>

<td className="p-3">

<div className="flex justify-center gap-3">

<button
onClick={()=>openEditModal(b)}
className="bg-yellow-400 px-3 py-1 rounded"
>
Edit
</button>

<DangerButton
onClick={()=>deleteBorrowing(b.id)}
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

<Modal show={showModal} onClose={closeModal}>

<h2 className="text-xl font-bold mb-4">

{editingBorrowing ? "Edit Peminjaman" : "Tambah Peminjaman"}

</h2>

<form onSubmit={submit} className="space-y-3">

<div className="grid md:grid-cols-2 gap-4">

<select
className="border rounded p-2 w-full"
value={data.member_id}
onChange={(e)=>setData("member_id",e.target.value)}
>

<option value="">Pilih Member</option>

{members.map(m => (
<option key={m.id} value={m.id}>
{m.id} - {m.name}
</option>
))}

</select>


<select
className="border rounded p-2 w-full"
value={data.book_id}
onChange={(e)=>setData("book_id",e.target.value)}
>

<option value="">Pilih Buku</option>

{books.map(b => (
<option key={b.id} value={b.id}>
{b.id} - {b.judul}
</option>
))}

</select>


<select
className="border rounded p-2 w-full"
value={data.status}
onChange={(e)=>setData("status",e.target.value)}
>

<option value="booking">booking</option>
<option value="dipinjam">dipinjam</option>
<option value="dikembalikan">dikembalikan</option>

</select>


<input
type="date"
className="border rounded p-2 w-full"
value={data.tanggal_peminjaman}
onChange={(e)=>setData("tanggal_peminjaman",e.target.value)}
/>


<input
type="date"
className="border rounded p-2 w-full"
value={data.tanggal_pengembalian}
onChange={(e)=>setData("tanggal_pengembalian",e.target.value)}
/>

</div>


<div className="flex justify-end gap-2 pt-4">

<SecondaryButton onClick={closeModal}>
Batal
</SecondaryButton>

<PrimaryButton type="submit" disabled={processing}>

{editingBorrowing ? "Save" : "Add"}

</PrimaryButton>

</div>

</form>

</Modal>

)}

</div>

</AuthenticatedLayout>

)

}