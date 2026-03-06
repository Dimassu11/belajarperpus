import { Link, usePage } from "@inertiajs/react";

import {
HomeIcon,
BookOpenIcon,
UsersIcon,
ClipboardDocumentListIcon,
UserCircleIcon
} from "@heroicons/react/24/outline";

export default function AdminSidebar() {

const { url } = usePage()

const menus = [
{
name: "Profile",
link: "/profile",
icon: UserCircleIcon
},
{
name: "Books",
link: "/books",
icon: BookOpenIcon
},
{
name: "Members",
link: "/members",
icon: UsersIcon
},
{
name: "Borrowings",
link: "/borrowings",
icon: ClipboardDocumentListIcon
}
]

return (

<div className="w-64 bg-slate-900 text-white min-h-screen">

<div className="p-6 text-2xl font-bold border-b border-slate-700">
Perpustakaan
</div>

<div className="p-4 space-y-2">

{menus.map((menu) => {

const Icon = menu.icon

const active = url.startsWith(menu.link)

return (

<Link
key={menu.name}
href={menu.link}
className={`flex items-center gap-3 p-3 rounded-lg transition
${active ? "bg-blue-600" : "hover:bg-slate-700"}
`}
>

<Icon className="w-5 h-5"/>

{menu.name}

</Link>

)

})}

</div>

</div>

)

}