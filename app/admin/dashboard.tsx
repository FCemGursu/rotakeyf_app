"use client"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState, useTransition, type FormEvent } from "react"
import { Box, Images, Layers, Bike, Plus, LogOut, X, Pencil, Trash2 } from "lucide-react"
import type { Category, SubCategory, Product, MotorListing } from "@prisma/client"
import { groups } from "@/lib/photos"
import styles from "./dashboard.module.css"

type Photo = {src:string;alt:string;group:number;hidden:boolean}
type Data = {categories:(Category & {products:Product[];subCategories:SubCategory[]})[];photos:Photo[];listings:MotorListing[];demo:boolean}
const tabs = [
  ["products","Ürünler","Ürün",Box], ["categories","Kategoriler","Kategori",Layers],
  ["gallery","Galeri","Fotoğraf",Images], ["motor-listings","İlanlar","İlan",Bike]
] as const
type Kind = typeof tabs[number][0] | "subcategories"
type Item = Partial<Omit<Product,"createdAt"|"updatedAt"> & Photo & {link:string}>
async function request(path:string, method:string, data?:FormData|object){
  const multipart=data instanceof FormData
  const res=await fetch("/api/"+path,{method,headers:multipart?{}:{"Content-Type":"application/json"},
    body:multipart?data:JSON.stringify(data)})
  if(res.status===401) location.assign("/admin/login")
  const json=await res.json().catch(()=>null)
  if(!res.ok) throw new Error(json?.error || "İşlem tamamlanamadı. Tekrar deneyin.")
  return json
}
export default function Dashboard({categories,photos,listings,demo}:Data){
  const router=useRouter()
  const [tab,setTab]=useState(0)
  const [search,setSearch]=useState("")
  const [filter,setFilter]=useState(0)
  const [editor,setEditor]=useState<{kind:Kind;item:Item}|null>(null)
  const [parent,setParent]=useState(0)
  const [url,setUrl]=useState("")
  const [busy,setBusy]=useState(false)
  const [pending,refresh]=useTransition()
  const [error,setError]=useState("")
  const [notice,setNotice]=useState("")
  const products=categories.flatMap(c=>c.products)
  const [kind,title,singular]=tabs[tab]
  const items:Item[]=[products,categories,photos,listings][tab]
  const shown=items.filter(i=>(!filter || filter===i.categoryId) && (i.name||i.alt||"").toLocaleLowerCase("tr").includes(search.trim().toLocaleLowerCase("tr")))
  const locked=busy||pending
  const row=editor?.item
  const type=editor?.kind
  const cat=categories.find(c=>c.id===parent)
  function edit(k:Kind,item:Item={}){
    setError("");setNotice("");setUrl(item.src||item.imageUrl||"")
    setParent(item.categoryId||filter||categories[0]?.id||0)
    setEditor({kind:k,item})
  }
  async function run(task:()=>Promise<void>){
    if(locked)return
    setBusy(true);setError("");setNotice("")
    try{await task()}catch(e){setError(e instanceof Error?e.message:"İşlem başarısız.")}
    finally{setBusy(false)}
  }
  function update(){
    setEditor(null);setNotice("Değişiklikler kaydedildi.")
    refresh(()=>router.refresh())
  }
  function remove(k:Kind,item:Item){
    const warning=k==="categories"?"Bağlı tüm ürünler ve alt kategoriler de silinecek.":k==="subcategories"?"Ürünler ana kategoride kalacak.":""
    if(confirm(item.name+" silinsin mi? "+warning)) void run(async()=>{
      await request(k+"/"+item.id,"DELETE");update()
    })
  }
  function save(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(!editor)return
    const form=new FormData(e.currentTarget)
    const field=(s:string)=>String(form.get(s)||"").trim()
    const name=field("name")
    const data:Item={name}
    if(type==="products")Object.assign(data,{categoryId:parent,subCategoryId:Number(field("sub"))||null,
      description:field("description"),price:field("price"),imageUrl:url||null,
      inStock:field("stock")==="ask"?null:field("stock")==="yes"})
    if(type==="subcategories")data.categoryId=parent
    if(type==="motor-listings")Object.assign(data,{imageUrl:url,link:field("link")})
    const body=type==="gallery"?{src:url,alt:name,group:Number(field("group")),hidden:form.has("hidden")}:data
    void run(async()=>{
      if(!name)throw Error("Başlık gerekli.")
      if(!url && (type==="gallery"||type==="motor-listings"))throw Error("Önce fotoğraf yükleyin.")
      if(type==="motor-listings"&&!data.link?.startsWith("https://"))throw Error("HTTPS ilan bağlantısı girin.")
      await request(editor.kind+(row?.id?"/"+row.id:""),row?.id?"PUT":"POST",body)
      setFilter(0);setSearch("");update()
    })
  }
  return <main className={styles.panel}>
    <div className={styles.frame}>
      <header><a href="/" target="_blank"><Image src="/rotayazı.png" width={124} height={50} alt="Siteyi aç"/></a>
        <span>{demo?"Yerel deneme":"Yönetim"}</span>
        <button onClick={()=>void run(async()=>{await request("auth/logout","POST");location.replace("/admin/login")})}><LogOut/>Çıkış</button>
      </header>
      <h1>Servis yönetimi</h1>
      <nav>{tabs.map(([k,t,,Icon],i)=><button key={k} aria-pressed={tab===i} onClick={()=>{setTab(i);setFilter(0);setSearch("");setError("");setNotice("")}}>
        <Icon/>{t}<b>{[products,categories,photos,listings][i].length}</b></button>)}</nav>
      <div className={styles.tools}>
        <input type="search" aria-label="Ara" value={search} placeholder={title+" içinde ara"} onChange={e=>setSearch(e.target.value)}/>
        {kind==="products"&&<select aria-label="Kategori filtresi" value={filter} onChange={e=>setFilter(Number(e.target.value))}><option value="0">Tüm kategoriler</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>}
        <button className={styles.primary} onClick={()=>kind==="products"&&!categories.length?edit("categories"):edit(kind)}><Plus/>{kind==="products"&&!categories.length?"Önce kategori ekle":singular+" ekle"}</button>
      </div>
      {notice&&<p role="status">{notice}</p>}
      {!editor&&error&&<p role="alert">{error}</p>}
      {!shown.length&&<p>Kayıt bulunamadı.</p>}
      <div className={kind==="gallery"?styles.grid:styles.list}>
        {shown.map(item=>{
          const category=categories.find(c=>c.id===(kind==="categories"?item.id:item.categoryId))
          const photo=item.src||item.imageUrl
          return <article key={item.id||item.src}>
            {photo&&<Image src={photo} alt="" width={96} height={96} unoptimized/>}
            <div className={styles.info}><strong>{item.name||item.alt}</strong>
              {kind==="products"&&<small>{[category?.name,category?.subCategories.find(s=>s.id===item.subCategoryId)?.name,item.price,item.inStock===null?"Stok sor":item.inStock?"Stokta":"Tükendi"].filter(Boolean).join(" · ")}</small>}
              {kind==="gallery"&&<small>{groups[item.group!]} · {item.hidden?"Gizli":"Yayında"}</small>}
              {kind==="categories"&&<><small>{category?.products.length} ürün</small>
                {category?.subCategories.map(s=><div key={s.id}><button onClick={()=>edit("subcategories",s)}>{s.name}<Pencil/></button>
                <button aria-label={s.name+" sil"} onClick={()=>remove("subcategories",s)}><Trash2/></button></div>)}
                <button onClick={()=>edit("subcategories",{categoryId:item.id})}><Plus/>Alt kategori</button></>}
            </div>
            <button aria-label={"Düzenle "+(item.name||item.alt)} onClick={()=>edit(kind,item)}><Pencil/></button>
            {kind!=="gallery"&&<button aria-label={"Sil "+item.name} disabled={locked} onClick={()=>remove(kind,item)}><Trash2/></button>}
          </article>
        })}
      </div>
    </div>
    {editor&&<div className={styles.overlay}>
      <form role="dialog" aria-modal="true" aria-label="Kayıt" onSubmit={save} onKeyDown={e=>{if(e.key==="Escape"&&!locked)setEditor(null)}}>
        <header><h2>{type==="subcategories"?"Alt kategori":type==="categories"?"Kategori":singular} {row?.id||row?.src?"düzenle":"ekle"}</h2>
          <button type="button" disabled={locked} aria-label="Kapat" onClick={()=>{setError("");setEditor(null)}}><X/></button></header>
        <label>Başlık<input required autoFocus maxLength={160} name="name" defaultValue={row?.name||row?.alt}/></label>
        {type==="gallery"&&<>
          <label>Grup<select name="group" defaultValue={row?.group||1}>{groups.slice(1).map((g,i)=><option value={i+1} key={g}>{g}</option>)}</select></label>
          <label><input type="checkbox" name="hidden" defaultChecked={row?.hidden}/> Galeride gizle</label>
        </>}
        {type==="products"&&<>
          <label>Kategori<select value={parent} onChange={e=>setParent(Number(e.target.value))}>{categories.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label>
          <label>Alt kategori<select key={parent} name="sub" defaultValue={row?.categoryId===parent?row?.subCategoryId||"":""}><option value="">Yok</option>{cat?.subCategories.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label>Fiyat<input name="price" placeholder="Örn. 500 TL" defaultValue={row?.price||""}/></label>
          <label>Stok<select name="stock" defaultValue={row?.inStock==null?"ask":row.inStock?"yes":"no"}><option value="ask">Stok sor</option><option value="yes">Stokta</option><option value="no">Tükendi</option></select></label>
          <label>Açıklama<textarea name="description" defaultValue={row?.description||""}/></label>
        </>}
        {type==="motor-listings"&&<label>İlan bağlantısı<input type="url" required name="link" defaultValue={row?.link}/></label>}
        {type!=="categories"&&type!=="subcategories"&&<>
          {url&&<Image src={url} width={120} height={100} alt="Önizleme" unoptimized/>}
          {!row?.src&&<label>Fotoğraf · En fazla 4 MB<input type="file" accept="image/jpeg,image/png,image/webp" disabled={locked} onChange={e=>{
            const file=e.target.files?.[0];if(!file)return
            e.target.value=""
            void run(async()=>{const form=new FormData();form.set("file",file);setUrl((await request("upload","POST",form)).url)})
          }}/></label>}
          {type==="products"&&url&&<button type="button" onClick={()=>setUrl("")}>Fotoğrafı kaldır</button>}
        </>}
        {error&&<p role="alert">{error}</p>}
        <button className={styles.primary} disabled={locked}>{locked?"Bekleyin…":"Kaydet"}</button>
      </form>
    </div>}
  </main>
}
