import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Sheet } from "./Sheet";
import { savePhoto } from "@/lib/photos";
import { fmt, useI18n } from "@/i18n";

export type DayPhotoInfo = { programName: string; day: number; total: number } | null;

const W = 1080, H = 1920; // Instagram Stories size

/** Draws her photo in Stories format with the day tag (02/21) and the words "soft club". */
async function compose(file: File, info: NonNullable<DayPhotoInfo>): Promise<Blob> {
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = URL.createObjectURL(file);
  });
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  // cover crop
  const s = Math.max(W / img.width, H / img.height);
  const w = img.width * s, h = img.height * s;
  g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  // soft gradients for legibility
  let gr = g.createLinearGradient(0, H * 0.55, 0, H);
  gr.addColorStop(0, "rgba(31,26,36,0)");
  gr.addColorStop(1, "rgba(31,26,36,.62)");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  gr = g.createLinearGradient(0, 0, 0, 360);
  gr.addColorStop(0, "rgba(31,26,36,.35)");
  gr.addColorStop(1, "rgba(31,26,36,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, 360);

  await document.fonts.load("300 120px Fraunces").catch(() => undefined);
  await document.fonts.load("italic 300 120px Fraunces").catch(() => undefined);
  await document.fonts.load("600 40px Urbanist").catch(() => undefined);

  // wordmark "soft club" (top)
  g.fillStyle = "#FFFFFF";
  g.textBaseline = "alphabetic";
  g.font = "300 96px Fraunces, Georgia, serif";
  const soft = "soft ";
  g.font = "300 96px Fraunces, Georgia, serif";
  const sw = g.measureText(soft).width;
  g.font = "italic 300 96px Fraunces, Georgia, serif";
  const cw = g.measureText("club").width;
  const x0 = (W - sw - cw) / 2;
  g.font = "300 96px Fraunces, Georgia, serif";
  g.fillText(soft, x0, 220);
  g.font = "italic 300 96px Fraunces, Georgia, serif";
  g.fillText("club", x0 + sw, 220);

  // day tag pill (bottom)
  const tag = `${String(info.day).padStart(2, "0")}/${String(info.total).padStart(2, "0")}`;
  g.font = "600 88px Urbanist, Arial, sans-serif";
  const tw = g.measureText(tag).width;
  const pw = tw + 120, ph = 150, px = (W - pw) / 2, py = H - 420;
  const grad = g.createLinearGradient(px, py, px + pw, py + ph);
  grad.addColorStop(0, "#B7A6E3");
  grad.addColorStop(0.55, "#E4A3B4");
  grad.addColorStop(1, "#FBE3D2");
  g.fillStyle = grad;
  g.beginPath();
  g.roundRect(px, py, pw, ph, ph / 2);
  g.fill();
  g.fillStyle = "#1F1A24";
  g.textAlign = "center";
  g.fillText(tag, W / 2, py + 108);
  // program name
  g.fillStyle = "rgba(255,255,255,.92)";
  g.font = "500 46px Urbanist, Arial, sans-serif";
  g.fillText(info.programName, W / 2, py + ph + 90);

  return await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/jpeg", 0.9));
}

export function DayPhotoSheet({ info, onClose, onSaved }: { info: DayPhotoInfo; onClose: () => void; onSaved: () => void }) {
  const { t } = useI18n();
  const P = t.dayPhoto;
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [stored, setStored] = useState(false);

  useEffect(() => {
    if (!info) {
      setBlob(null);
      setUrl(null);
      setMsg("");
      setStored(false);
    }
  }, [info]);

  const pick = async (f?: File) => {
    if (!f || !info) return;
    const b = await compose(f, info);
    setBlob(b);
    setUrl(URL.createObjectURL(b));
    setMsg("");
    setStored(false);
  };

  const fileName = info ? `softclub-${String(info.day).padStart(2, "0")}-${info.total}.jpg` : "softclub.jpg";
  const keep = async () => {
    if (!blob || !info || stored) return;
    await savePhoto({ id: `${Date.now()}`, date: new Date().toISOString().slice(0, 10), program: info.programName, tag: `${info.day}/${info.total}`, blob }).catch(() => undefined);
    setStored(true);
    onSaved();
  };
  const save = async () => {
    if (!blob) return;
    await keep();
    const a = document.createElement("a");
    a.href = url!;
    a.download = fileName;
    a.click();
    setMsg(P.saved);
  };
  const share = async () => {
    if (!blob) return;
    await keep();
    const file = new File([blob], fileName, { type: "image/jpeg" });
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch {
        /* cancelled */
        return;
      }
    }
    const a = document.createElement("a");
    a.href = url!;
    a.download = fileName;
    a.click();
    setMsg(P.shareFallback);
  };

  return (
    <Sheet open={!!info} onClose={onClose} label={info ? fmt(P.done, { n: info.day, total: info.total }) : ""}>
      {info && (
        <div className="p-6">
          <p className="text-3xl">🏅</p>
          <h2 className="mt-2 text-[1.8rem] leading-tight">{fmt(P.done, { n: String(info.day).padStart(2, "0"), total: info.total })}</h2>
          <p className="mt-1 text-sm text-muted">{P.text}</p>

          <input ref={camera} type="file" accept="image/*" capture="user" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          <input ref={gallery} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />

          {url ? (
            <>
              <img src={url} alt="" className="mx-auto mt-5 aspect-[9/16] w-[62%] rounded-3xl object-cover shadow-soft" />
              <div className="mt-5 grid grid-cols-2 gap-2">
                <Button variant="ghost" onClick={save}>{P.save}</Button>
                <Button variant="glow" onClick={share}>{P.share}</Button>
              </div>
              <button onClick={() => camera.current?.click()} className="mt-2 w-full py-2 text-sm text-muted">{P.retake}</button>
              {msg && <p className="mt-2 text-center text-sm text-ink/80">{msg}</p>}
            </>
          ) : (
            <>
              <div className="mx-auto mt-5 grid aspect-[9/16] w-[52%] place-items-center rounded-3xl bg-[linear-gradient(160deg,#E3DBF5,#FBE3EA)] shadow-soft">
                <div className="text-center">
                  <p className="font-display text-2xl">soft <i>club</i></p>
                  <span className="mt-24 inline-block rounded-full bg-glow px-4 py-1.5 font-semibold">{String(info.day).padStart(2, "0")}/{String(info.total).padStart(2, "0")}</span>
                </div>
              </div>
              <Button className="mt-5 w-full" onClick={() => camera.current?.click()}>{P.take}</Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => gallery.current?.click()}>{P.choose}</Button>
              <button onClick={onClose} className="mt-2 w-full py-2 text-sm text-muted">{P.skip}</button>
            </>
          )}
          <p className="mt-3 text-center text-[11px] text-muted">{P.privacy}</p>
        </div>
      )}
    </Sheet>
  );
}
