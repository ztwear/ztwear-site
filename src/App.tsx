import React, { useEffect, useMemo, useState } from 'react';
import { PRODUCTS, SIZES, WA_NUMBERS, GOVERNORATES, PHOTOS, DEFAULT_PHOTO, OFFER_END, OFFER_RENEW_DAYS, BULK, FREE_METRO, NEWEST_ID, INSTAGRAM, COMING_SOON, type Product } from './data';

type Line = { key: string; product: Product; color: string; size: string; fit: string; qty: number };


const nf = (n: number) => n.toLocaleString('en-US');

function ProductCard({ product, onAdd }: { product: Product; onAdd: (l: Omit<Line, 'key' | 'qty'>) => void }) {
    const [color, setColor] = useState('');
    const [size, setSize] = useState('');
    const [fit, setFit] = useState(product.fits[0]);
    const [added, setAdded] = useState(false);
    const needColor = product.colors.length > 0;
    const ready = (!needColor || color) && size;
    const add = () => {
        if (!ready) return;
        onAdd({ product, color: color || 'يتحدد على واتساب', size, fit });
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
    };
    const photos = PHOTOS[product.id];
    const picked = product.colors.find(c => c.name === color);
    const shown = photos ? (color ? photos[color] : photos[DEFAULT_PHOTO[product.id]]) : undefined;
    return <article className="zt-card">
        {photos && color && !shown
            ? <div className="zt-photo zt-soon" style={{ background: picked?.hex }} aria-hidden="true"><span style={{ color: '#fff', mixBlendMode: 'difference' }}>{color}</span><small style={{ color: '#fff', mixBlendMode: 'difference' }}>صورة هذا اللون قريبا</small></div>
            : shown
            ? <img className="zt-photo" src={shown} alt={`${product.name}${color ? ' ' + color : ''}`} />
            : <div className="zt-photo zt-soon" aria-hidden="true"><span>{product.en}</span><small>الصورة قريبا</small></div>}
        <div className="zt-card-top">
            <div>
                <div className="zt-en">{product.en}</div>
                <h3 className="zt-name">{product.name}</h3>
                {product.fabric && <div className="zt-sub">{product.fabric}</div>}
            </div>
            {product.price !== null
                ? <div className="zt-price-wrap">
                    {product.was ? <div className="zt-deal"><span className="zt-badge">خصم {Math.round((product.was - product.price) / product.was * 100)}٪</span><span className="zt-limited">لفترة محدودة</span></div> : null}
                    <div className="zt-price"><bdi>{nf(product.price)}</bdi><span> جنيه</span>{product.was ? <del className="zt-was"><bdi>{nf(product.was)}</bdi> جنيه</del> : null}</div>
                  </div>
                : <div className="zt-price zt-ask">السعر على واتساب</div>}
        </div>

        {product.fits.length > 1 && <div className="zt-field">
            <div className="zt-label">القصة</div>
            <div className="zt-chips">{product.fits.map(f => <button type="button" key={f} className={'zt-chip' + (fit === f ? ' is-on' : '')} onClick={() => setFit(f)}>{f}</button>)}</div>
        </div>}
        {product.fits.length === 1 && <div className="zt-sub">{product.fits[0]}</div>}

        {needColor && <div className="zt-field">
            <div className="zt-label">اللون {color && <b>: {color}</b>}</div>
            <div className="zt-swatches">{product.colors.map(c => <button type="button" key={c.name} aria-label={c.name} title={c.name}
                className={'zt-swatch' + (color === c.name ? ' is-on' : '')} style={{ background: c.hex }} onClick={() => setColor(c.name)} />)}</div>
        </div>}

        <div className="zt-field">
            <div className="zt-label">المقاس</div>
            <div className="zt-chips">{SIZES.map(s => <button type="button" key={s} className={'zt-chip' + (size === s ? ' is-on' : '')} onClick={() => setSize(s)}><bdi>{s}</bdi></button>)}</div>
        </div>

        {product.sizeGuide && <details className="zt-chart">
            <summary>دليل المقاسات بالوزن</summary>
            <table>
                <thead><tr><th>المقاس</th><th>الوزن</th></tr></thead>
                <tbody>{product.sizeGuide.rows.map(r => <tr key={r.size} className={size === r.size ? 'is-on' : ''}>
                    <td><bdi>{r.size}</bdi></td>
                    <td>لحد <bdi>{r.weight}</bdi> كجم</td>
                </tr>)}</tbody>
            </table>
            <p className="zt-chart-note">المقاسات بالوزن. لو وزنك بين مقاسين، خد الأكبر.</p>
        </details>}

        <button type="button" className="zt-add" disabled={!ready} onClick={add}>
            {added ? 'اتضاف للطلب ✓' : ready ? 'ضيف للطلب' : needColor ? 'اختار اللون والمقاس' : 'اختار المقاس'}
        </button>
        <div className="zt-print">
            <span>عايزها مطبوعة؟ كلمنا على واتساب</span>
            <div className="zt-two">{WA_NUMBERS.map(n => <a key={n.intl} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${n.intl}?text=${encodeURIComponent(`السلام عليكم، عايز ${product.name} مطبوع` + (color ? ` - اللون: ${color}` : '') + (size ? ` - المقاس: ${size}` : '') + '. ممكن تفاصيل الطباعة والسعر؟')}`}><bdi>{n.local}</bdi></a>)}</div>
        </div>
    </article>;
}


function Countdown() {
    const [now, setNow] = useState(Date.now());
    useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
    if (!OFFER_END) return null;
    let end = new Date(OFFER_END).getTime();
    while (end - now <= 0) end += OFFER_RENEW_DAYS * 86400000;
    const left = end - now;
    if (!(left > 0)) return null;
    const d = Math.floor(left / 86400000), h = Math.floor(left / 3600000) % 24, m = Math.floor(left / 60000) % 60, sec = Math.floor(left / 1000) % 60;
    const cell = (v: number, l: string) => <div className="zt-cd-cell"><b><bdi>{String(v).padStart(2, '0')}</bdi></b><span>{l}</span></div>;
    return <div className="zt-cd"><div className="zt-cd-title">العرض بينتهي بعد 🔥</div><div className="zt-cd-row">{cell(d, 'يوم')}{cell(h, 'ساعة')}{cell(m, 'دقيقة')}{cell(sec, 'ثانية')}</div></div>;
}

export function App() {
    const [lines, setLines] = useState<Line[]>([]);

    const add = (l: Omit<Line, 'key' | 'qty'>) => {
        const key = [l.product.id, l.color, l.size, l.fit].join('|');
        setLines(prev => prev.some(x => x.key === key)
            ? prev.map(x => x.key === key ? { ...x, qty: x.qty + 1 } : x)
            : [...prev, { ...l, key, qty: 1 }]);
    };
    const change = (key: string, d: number) => setLines(prev => prev.map(x => x.key === key ? { ...x, qty: x.qty + d } : x).filter(x => x.qty > 0));

    const { subtotal, discount, freeMetro, total, hasAsk, count } = useMemo(() => {
        const sub = lines.reduce((s, l) => s + (l.product.price ?? 0) * l.qty, 0);
        const perProduct = new Map<string, number>();
        lines.forEach(l => { if (l.product.price !== null) perProduct.set(l.product.id, (perProduct.get(l.product.id) ?? 0) + l.qty); });
        const disc = [...perProduct.values()].filter(q => q >= BULK.minSameProduct).length * BULK.amount;
        const priced = lines.filter(l => l.product.price !== null);
        const mixed = disc === 0 && new Set(priced.map(l => l.product.id)).size >= 2 && priced.reduce((s, l) => s + l.qty, 0) >= FREE_METRO.minPieces;
        return { subtotal: sub, discount: disc, freeMetro: mixed, total: sub - disc,
        hasAsk: lines.some(l => l.product.price === null),
        count: lines.reduce((s, l) => s + l.qty, 0) };
    }, [lines]);

    const [name, setName] = useState('');
    const [gov, setGov] = useState('');
    const [mode, setMode] = useState<'address' | 'metro'>('address');
    const [details, setDetails] = useState('');
    const deliveryReady = gov !== '' && details.trim() !== '';
    const message = useMemo(() => {
        const rows = lines.map((l, i) => {
            const fit = l.product.fits.length > 1 ? ` - ${l.fit}` : '';
            const price = l.product.price !== null ? ` - ${nf(l.product.price * l.qty)} جنيه` : ' - عايز أعرف السعر';
            return `${i + 1}. ${l.product.name}${fit} - ${l.color} - مقاس ${l.size} - عدد ${l.qty}${price}`;
        });
        const parts = ['أهلا ZT WEAR، عايز اطلب:', '', ...rows, ''];
        if (discount > 0) parts.push(`المجموع: ${nf(subtotal)} جنيه`, `خصم الكمية (${String(BULK.minSameProduct).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d])} قطع أو أكتر من نفس المنتج): -${nf(discount)} جنيه`);
        if (freeMetro) parts.push('التوصيل مجاني لأقرب محطة مترو 🎉');
        if (total > 0) parts.push(`الإجمالي: ${nf(total)} جنيه${hasAsk ? ' (غير شامل المطبوع)' : ''}${freeMetro && mode === 'metro' ? ' (شامل الشحن لأقرب محطة مترو)' : ' (غير شامل الشحن)'}`);
        parts.push(`الاسم: ${name.trim() || '-'}`, `المحافظة: ${gov || '-'}`, mode === 'metro' ? `التوصيل: لأقرب محطة مترو - ${details.trim() || '-'}` : `التوصيل: لعنوان - ${details.trim() || '-'}`, 'عايز أكمل الدفع والتأكيد.');
        return parts.join('\n');
    }, [lines, subtotal, discount, freeMetro, total, hasAsk, name, gov, mode, details]);

    const hrefFor = (n: string) => `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
    const [fabOpen, setFabOpen] = useState(false);

    return <div className="zt-root" lang="ar" dir="rtl">
        <header className="zt-hero">
            <div className="zt-brand">ZT WEAR</div>
            <h1 className="zt-title">ستريت وير مصري. شغل مظبوط.</h1>
            <p className="zt-lead">اختار قطعتك، ضيفها للطلب، وكمّل الدفع والتأكيد على واتساب. الشحن لكل المحافظات.</p>
        </header>
        <p className="zt-banner">أي قطعة متاحة مطبوعة. تفاصيل الطباعة والسعر بنتفق عليها على واتساب.</p>

        <Countdown />
        {NEWEST_ID && PRODUCTS.filter(p => p.id === NEWEST_ID).map(p => <section key={p.id} className="zt-new" aria-label="جديدنا">
            <h2 className="zt-new-title">جديدنا <span>NEW DROP</span></h2>
            <div className="zt-grid"><ProductCard product={p} onAdd={add} /></div>
        </section>)}
        <section className="zt-grid" aria-label="المنتجات">
            {PRODUCTS.filter(p => p.id !== NEWEST_ID).map(p => <ProductCard key={p.id} product={p} onAdd={add} />)}
        </section>

        {COMING_SOON.map(c => <section key={c.name} className="zt-teaser" aria-label="قريبا">
            <div className="zt-teaser-tag">COMING SOON</div>
            <h2>{c.name}</h2>
            <p>{c.note}</p>
        </section>)}

        <a className="zt-igcard" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <span className="zt-ig-k">تطمن على شغلنا بنفسك</span>
            <b>تابعنا على إنستجرام</b>
            <span className="zt-ig-h" dir="ltr">@ztwear.egy</span>
        </a>

        <section className="zt-cart" aria-label="طلبك">
            <div className="zt-cart-head"><h2>طلبك</h2><span>{count > 0 ? <><bdi>{count}</bdi> قطعة</> : 'فاضي'}</span></div>
            {lines.length === 0 && <p className="zt-empty">لسه ما اخترتش حاجة. اختار من فوق.</p>}
            {lines.map(l => <div key={l.key} className="zt-line">
                <div className="zt-line-info">
                    <b>{l.product.name}</b>
                    <span>{l.product.fits.length > 1 ? l.fit + ' - ' : ''}{l.color} - مقاس <bdi>{l.size}</bdi></span>
                </div>
                <div className="zt-qty">
                    <button type="button" aria-label="قلل" onClick={() => change(l.key, -1)}>−</button>
                    <bdi>{l.qty}</bdi>
                    <button type="button" aria-label="زوّد" onClick={() => change(l.key, 1)}>+</button>
                </div>
                <div className="zt-line-price">{l.product.price !== null ? <><bdi>{nf(l.product.price * l.qty)}</bdi> جنيه</> : 'السعر على واتساب'}</div>
            </div>)}
            {lines.length > 0 && <>
                {discount > 0 && <><div className="zt-sub"><span>المجموع</span><span><bdi>{nf(subtotal)}</bdi> جنيه</span></div>
                <div className="zt-sub zt-disc"><span>خصم الكمية</span><span>-<bdi>{nf(discount)}</bdi> جنيه</span></div></>}
                <div className="zt-total"><span>الإجمالي{hasAsk ? ' (غير شامل المطبوع)' : ''}</span><b><bdi>{nf(total)}</bdi> جنيه</b></div>
                {freeMetro && <div className="zt-free">التوصيل مجاني لأقرب محطة مترو 🎉</div>}
                <p className="zt-note">سعر الشحن بيختلف حسب المحافظة وبيتأكد على واتساب. الدفع عربون والباقي كاش عند الاستلام.</p>
            </>}
            {lines.length > 0 && <div className="zt-delivery">
                <div className="zt-label">بيانات التوصيل</div>
                <input className="zt-input" type="text" placeholder="الاسم" value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                <select className="zt-input" value={gov} onChange={e => setGov(e.target.value)} aria-label="المحافظة">
                    <option value="">اختار المحافظة</option>
                    {GOVERNORATES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <div className="zt-chips">
                    <button type="button" className={'zt-chip' + (mode === 'address' ? ' is-on' : '')} onClick={() => setMode('address')}>توصيل لعنوان</button>
                    <button type="button" className={'zt-chip' + (mode === 'metro' ? ' is-on' : '')} onClick={() => setMode('metro')}>توصيل لأقرب محطة مترو</button>
                </div>
                <input className="zt-input" type="text" placeholder={mode === 'metro' ? 'اسم المحطة أو المنطقة' : 'العنوان بالتفصيل والمنطقة'} value={details} onChange={e => setDetails(e.target.value)} />
            </div>}
            {lines.length > 0 && !deliveryReady && <p className="zt-note">اختار المحافظة واكتب العنوان أو المحطة عشان تكمل على واتساب.</p>}
            {lines.length > 0 && deliveryReady
                ? <div className="zt-wa-two"><div className="zt-label">كمّل الطلب على واتساب (أي رقم من الاتنين)</div>{WA_NUMBERS.map(n => <a key={n.intl} className="zt-wa" href={hrefFor(n.intl)} target="_blank" rel="noopener noreferrer"><bdi>{n.local}</bdi></a>)}</div>
                : <span className="zt-wa is-off" aria-disabled="true">كمّل الطلب على واتساب</span>}
        </section>

        {fabOpen && <div className="zt-fabmenu">{WA_NUMBERS.map(n => <a key={n.intl} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${n.intl}?text=${encodeURIComponent('السلام عليكم، عندي استفسار عن ZT WEAR')}`}><bdi>{n.local}</bdi></a>)}</div>}
        <button type="button" className="zt-fab" aria-label="كلمنا على واتساب" aria-expanded={fabOpen} onClick={() => setFabOpen(o => !o)}>
            <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.800 1.500 5.600 1.500 7 0 12.600-5.600 12.600-12.500S23 3 16 3zm0 22.800c-1.800 0-3.500-.5-5-1.400l-.4-.2-4.400 1.200 1.200-4.300-.3-.4a10.300 10.300 0 0 1-1.600-5.500C5.500 9.800 10.200 5.200 16 5.200s10.500 4.600 10.500 10.300S21.800 25.800 16 25.800zm5.700-7.700c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-.9 1.200-.2.200-.3.200-.6.100-.3-.2-1.300-.5-2.500-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.3 0-.5.100-.6l.5-.5c.1-.2.200-.3.300-.5.100-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.2.200 2.100 3.300 5.200 4.500 3.100 1.200 3.100.8 3.600.8.600-.1 1.900-.8 2.100-1.500.3-.7.3-1.400.2-1.500-.1-.2-.3-.2-.6-.4z"/></svg>
        </button>
        <footer className="zt-foot"><a className="zt-ig" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">إنستجرام @ztwear.egy</a><br />ZT WEAR · @ztwear.egy · واتساب: <bdi>01508799766</bdi> / <bdi>01500053993</bdi></footer>
    </div>;
}
