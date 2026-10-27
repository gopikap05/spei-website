import { useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { Helmet } from "react-helmet-async";
import productData from "../data/productData";
import ImageLightbox from "../components/common/ImageLightbox";

function ProductSingle() {
  const { id } = useParams();
  const product = productData.find((item) => item.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "60px", md: "100px" },
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#071b3f",
              fontSize: { xs: "22px", md: "32px" },
            }}
          >
            Product not found
          </Typography>
        </Box>
      </Box>
    );
  }

  const productImages = product.images || [product.singleImage];

  return (
    <>
      <Helmet>
        <title>
          {product.title} | Custom SPM Machine Manufacturer | SP Engineers India
        </title>
        <meta
          name="description"
          content={`${product.title} - High quality custom special purpose machine by SP Engineers India. Designed for industrial automation, efficiency, and high performance in manufacturing.`}
        />
        <link
          rel="canonical"
          href={`https://www.spei.in/products/${product.id}`}
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          property="og:title"
          content={`${product.title} | SP Engineers India`}
        />
        <meta
          property="og:description"
          content={`${product.title} - Custom SPM machine for industrial automation and manufacturing efficiency.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.spei.in/products/${product.id}`}
        />
      </Helmet>

      <h1 style={{ display: "none" }}>
        {product.title} - Custom Special Purpose Machine Manufacturer in India |
        SP Engineers India
      </h1>

      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "40px", sm: "60px", md: "80px", lg: "100px" },
          background: "#f5f7fb",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "#071b3f",
              mb: { xs: 3, md: 5 },
              fontSize: { xs: "24px", sm: "28px", md: "34px", lg: "40px" },
            }}
          >
            {product.title}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 4, md: 6 },
              alignItems: "flex-start",
            }}
          >
            {/* LEFT — Gallery: 1 big image + 3 thumbnails in one row */}
            <Box sx={{ width: { xs: "100%", md: "50%" } }}>
              {/* Main Image */}
              <Box
                sx={{
                  width: "100%",
                  mb: 2,
                  borderRadius: { xs: "8px", md: "12px" },
                  overflow: "hidden",
                  background: "#fff",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                }}
              >
                <ImageLightbox
                  src={productImages[selectedImage]}
                  alt={`${product.title} - image ${selectedImage + 1}`}
                  sx={{
                    width: "100%",
                    height: {
                      xs: "260px",
                      sm: "340px",
                      md: "400px",
                      lg: "460px",
                    },
                    objectFit: "cover",
                    display: "block",
                    transition: "opacity 0.3s ease",
                  }}
                />
              </Box>

              {/* Thumbnails — exactly 3 in a single row */}
              {productImages.length > 1 && (
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: { xs: 1.5, sm: 2 },
                  }}
                >
                  {productImages.slice(0, 3).map((image, index) => (
                    <Box
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      sx={{
                        height: { xs: "80px", sm: "100px", md: "120px" },
                        borderRadius: "8px",
                        overflow: "hidden",
                        cursor: "pointer",
                        border:
                          selectedImage === index
                            ? "3px solid #FFC400"
                            : "2px solid transparent",
                        transition: "all 0.3s ease",
                        opacity: selectedImage === index ? 1 : 0.75,
                        "&:hover": {
                          opacity: 1,
                          transform: "translateY(-3px)",
                          border:
                            selectedImage === index
                              ? "3px solid #FFC400"
                              : "2px solid #ccc",
                        },
                        boxShadow:
                          selectedImage === index
                            ? "0 6px 16px rgba(255,196,0,0.35)"
                            : "0 2px 8px rgba(0,0,0,0.08)",
                      }}
                    >
                      <img
                        src={image}
                        alt={`${product.title} thumbnail ${index + 1}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>

            {/* RIGHT — Expanded info panel */}
            <Box sx={{ width: { xs: "100%", md: "50%" } }}>
              {/* Short description */}
              <Typography
                sx={{
                  lineHeight: 1.8,
                  color: "#555",
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                    lg: "17px",
                  },
                }}
              >
                {product.description}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: "#666",
                  fontSize: { xs: "13px", sm: "14px", md: "15px" },
                  lineHeight: 1.7,
                }}
              >
                SP Engineers India manufactures high-performance custom special
                purpose machines tailored for industrial automation and
                production efficiency across various industries in India.
              </Typography>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#071b3f",
                      mb: 1.5,
                      fontSize: { xs: "15px", md: "17px" },
                    }}
                  >
                    Key Features
                  </Typography>
                  <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
                    {product.features.map((f, i) => (
                      <Typography
                        component="li"
                        key={i}
                        sx={{
                          color: "#555",
                          fontSize: { xs: "13px", md: "14.5px" },
                          lineHeight: 1.8,
                          mb: 0.3,
                        }}
                      >
                        {f}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              )}

              {/* Specifications */}
              {product.specs && product.specs.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#071b3f",
                      mb: 1.5,
                      fontSize: { xs: "15px", md: "17px" },
                    }}
                  >
                    Specifications
                  </Typography>
                  <Box
                    sx={{
                      background: "#fff",
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: "1px solid #e6e9f0",
                    }}
                  >
                    {product.specs.map((s, i) => (
                      <Box
                        key={i}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 2,
                          px: 2,
                          py: 1.2,
                          borderBottom:
                            i !== product.specs.length - 1
                              ? "1px solid #eef1f7"
                              : "none",
                          background: i % 2 === 0 ? "#fafbfe" : "#fff",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#071b3f",
                            fontWeight: 600,
                            fontSize: { xs: "12.5px", md: "13.5px" },
                          }}
                        >
                          {s.label}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#555",
                            fontSize: { xs: "12.5px", md: "13.5px" },
                            textAlign: "right",
                          }}
                        >
                          {s.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* Specs disclaimer */}
                  {product.specsNote && (
                    <Typography
                      sx={{
                        mt: 1.5,
                        color: "#6b7280",
                        fontStyle: "italic",
                        fontSize: { xs: "12px", md: "13px" },
                        lineHeight: 1.6,
                      }}
                    >
                      {product.specsNote}
                    </Typography>
                  )}
                </Box>
              )}

              {/* Applications */}
              {product.applications && product.applications.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#071b3f",
                      mb: 1.5,
                      fontSize: { xs: "15px", md: "17px" },
                    }}
                  >
                    Applications
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {product.applications.map((a, i) => (
                      <Box
                        key={i}
                        sx={{
                          px: 1.6,
                          py: 0.7,
                          borderRadius: "20px",
                          background: "#eef2fb",
                          color: "#0b2a66",
                          fontSize: { xs: "12px", md: "13px" },
                          fontWeight: 600,
                        }}
                      >
                        {a}
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}

              {/* CTA button inside right panel */}
              <Button
                component={NavLink}
                to="/contact"
                variant="contained"
                sx={{
                  mt: 4,
                  backgroundColor: "#FFC400",
                  color: "#071b3f",
                  fontWeight: 700,
                  fontSize: { xs: "13px", sm: "14px", md: "15px" },
                  px: { xs: 4, md: 5 },
                  py: { xs: 1.3, md: 1.6 },
                  borderRadius: "8px",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#e6b000",
                    transform: "translateY(-3px)",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                  },
                }}
              >
                Request a Quote
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Bottom CTA banner */}
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "40px", sm: "60px", md: "80px", lg: "100px" },
          background: "#f5f7fb",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
          <Box
            sx={{
              background: "linear-gradient(135deg, #071b3f 0%, #0b2a66 100%)",
              color: "white",
              borderRadius: { xs: "12px", md: "16px" },
              textAlign: "center",
              py: { xs: 4, sm: 5, md: 6 },
              px: { xs: 3, sm: 5, md: 8 },
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: "20px", sm: "24px", md: "28px", lg: "32px" },
              }}
            >
              Interested in this product?
            </Typography>

            <Typography
              sx={{
                maxWidth: "600px",
                mx: "auto",
                mb: { xs: 3, md: 4 },
                opacity: 0.9,
                fontSize: { xs: "13px", sm: "14px", md: "16px" },
                lineHeight: 1.7,
              }}
            >
              Contact our team to discuss your requirements and get a
              customized solution for your industrial application.
            </Typography>

            <Button
              component={NavLink}
              to="/contact"
              variant="contained"
              sx={{
                backgroundColor: "#FFC400",
                color: "#071b3f",
                fontWeight: 700,
                fontSize: { xs: "13px", sm: "14px", md: "15px" },
                px: { xs: 4, md: 5 },
                py: { xs: 1.3, md: 1.6 },
                borderRadius: "8px",
                textDecoration: "none",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#e6b000",
                  transform: "translateY(-3px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                },
              }}
            >
              Contact Us
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ProductSingle;