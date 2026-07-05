function ProductCard({ product }) {
  const { title, price, description, image } = product;

  return (
    <div style={{
      width: "260px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      padding: "16px",
      transition: "0.3s",
      marginBottom: "20px",
    }}
    >
      <img src={image} alt={title} style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "10px" }} />
      <h2 style={{ fontSize: "22px", marginTop: "12px", color: "#333" }}>{title}</h2>
      <p style={{ fontSize: "14px", color: "#666", lineHeight: "1.5" }}>{description}</p>
      <span style={{ fontSize: "22px", fontWeight: "bold", color: "green", display: "block", marginTop: "15px" }}>
        RS:{price}
      </span>
      <button style={{ backgroundColor: "#2563eb", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", marginTop: "10px" }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;