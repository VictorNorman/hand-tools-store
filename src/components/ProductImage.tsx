interface ProductImageProps {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className="detail-image-col">
      <div className="detail-img-wrap">
        <img src={src} alt={alt} />
      </div>
    </div>
  );
}
