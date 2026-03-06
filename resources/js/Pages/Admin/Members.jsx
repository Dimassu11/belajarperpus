import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, useForm } from '@inertiajs/react'
import { useState } from 'react'

import PrimaryButton from '@/Components/PrimaryButton'
import SecondaryButton from '@/Components/SecondaryButton'
import DangerButton from '@/Components/DangerButton'
import TextInput from '@/Components/TextInput'
import Modal from '@/Components/Modal'

export default function Members({ auth, members = [] }) {

const [showModal,setShowModal] = useState(false)

const {data,setData,post,delete:destroy,reset,processing} = useForm({
name:"",
email:"",
age:"",
phone:"",
address:"",
password:""
})

function openCreateModal(){
reset()
setShowModal(true)
}

function closeModal(){
setShowModal(false)
reset()
}

function submit(e){
e.preventDefault()

post('/members',{
onSuccess:closeModal
})
}

function deleteMember(id){

if(confirm("Hapus member ini?")){
destroy(`/members/${id}`)
}

}

return(

<AuthenticatedLayout user={auth.user}>
<Head title="Members"/>

<div className="p-6">

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
Daftar Member
</h1>

<PrimaryButton onClick={openCreateModal}>
Tambah Member
</PrimaryButton>

</div>

<div className="bg-white shadow rounded">

<table className="w-full">

<thead className="bg-gray-100">

<tr>
<th className="p-3">Name</th>
<th className="p-3">Email</th>
<th className="p-3">Age</th>
<th className="p-3">Phone</th>
<th className="p-3">Address</th>
<th className="p-3">Aksi</th>
</tr>

</thead>

<tbody>

{members.length === 0 && (
<tr>
<td colSpan="6" className="p-4 text-center">
Belum ada member
</td>
</tr>
)}

{members.map(member=>(
<tr key={member.id} className="border-t">

<td className="p-3">{member.name}</td>
<td className="p-3">{member.email}</td>
<td className="p-3">{member.age}</td>
<td className="p-3">{member.phone}</td>
<td className="p-3">{member.address}</td>

<td className="p-3">

<DangerButton
onClick={()=>deleteMember(member.id)}
>
Delete
</DangerButton>

</td>

</tr>
))}

</tbody>

</table>

</div>


{showModal && (

<Modal show={showModal} onClose={closeModal}>

<h2 className="text-xl font-bold mb-4">
Tambah Member
</h2>

<form onSubmit={submit} className="space-y-3">

<TextInput
placeholder="Name"
value={data.name}
onChange={(e)=>setData("name",e.target.value)}
/>

<TextInput
placeholder="Email"
value={data.email}
onChange={(e)=>setData("email",e.target.value)}
/>

<TextInput
type="number"
placeholder="Age"
value={data.age}
onChange={(e)=>setData("age",e.target.value)}
/>

<TextInput
placeholder="Phone"
value={data.phone}
onChange={(e)=>setData("phone",e.target.value)}
/>

<TextInput
placeholder="Address"
value={data.address}
onChange={(e)=>setData("address",e.target.value)}
/>

<TextInput
type="password"
placeholder="Password"
value={data.password}
onChange={(e)=>setData("password",e.target.value)}
/>

<div className="flex justify-end gap-2 pt-4">

<SecondaryButton onClick={closeModal}>
Batal
</SecondaryButton>

<PrimaryButton type="submit" disabled={processing}>
Add
</PrimaryButton>

</div>

</form>

</Modal>

)}

</div>

</AuthenticatedLayout>

)

}