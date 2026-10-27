import { Box, Typography, Button } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { NavLink } from "react-router-dom";
import productData from "../../data/productData";
import ProductCard from "../products/ProductCard";
import { Reveal, RevealGroup, RevealItem } from "../common/Reveal";

function ProductsSection() {
  const previewProducts = productData.slice(0, 2);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "96px", lg: "112px" },
        backgroundColor: "#ffffff",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* very light blueprint dots for texture */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(10,61,145,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(180deg, #000 0%, transparent 55%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />

      <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto", position: "relative" }}>
        <Box sx={{ textAlign: "center", mb: { xs: 5, sm: 6, md: 8 } }}>
          <Reveal>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
              <Typography
                variant="overline"
                sx={{
                  color: "#7a6000",
                  fontWeight: 800,
                  letterSpacing: 2,
                  lineHeight: 1,
                  fontSize: { xs: "11px", sm: "12px", md: "13px" },
                }}
              >
                OUR PRODUCTS
              </Typography>
              <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
            </Box>
          </Reveal>

          <Reveal delay={0.08}>
            <Typography
              component="h2"
              sx={{
                fontWeight: 800,
                mt: 2,
                color: "#071b3f",
                letterSpacing: "-0.015em",
                lineHeight: 1.2,
                maxWidth: "900px",
                mx: "auto",
                fontSize: { xs: "26px", sm: "32px", md: "40px", lg: "46px" },
              }}
            >
              Special Purpose Machines & Automation Solutions
            </Typography>
          </Reveal>

          <Reveal delay={0.16}>
            <Typography
              sx={{
                mt: 2.5,
                color: "#3d4660",
                maxWidth: "640px",
                mx: "auto",
                lineHeight: 1.8,
                fontSize: { xs: "14px", sm: "15px", md: "16px" },
              }}
            >
              Explore our range of <strong>custom SPM machinery</strong> and{" "}
              <strong>industrial automation systems</strong> designed for precision
              engineering and manufacturing efficiency.
            </Typography>
          </Reveal>
        </Box>

        <RevealGroup stagger={0.16} amount={0.1}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              gap: { xs: "20px", sm: "24px", md: "32px", lg: "40px" },
              alignItems: "stretch",
            }}
          >
            {previewProducts.map((product) => (
              <RevealItem key={product.id} style={{ height: "100%" }}>
                <ProductCard product={product} />
              </RevealItem>
            ))}
          </Box>
        </RevealGroup>

        <Reveal delay={0.1}>
          <Box sx={{ textAlign: "center", mt: { xs: 5, sm: 6, md: 8 } }}>
            <Button
              component={NavLink}
              to="/products"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                backgroundColor: "#071b3f",
                color: "white",
                px: { xs: 4, md: 5 },
                py: { xs: 1.4, md: 1.7 },
                fontWeight: 700,
                fontSize: { xs: "13px", sm: "14px", md: "15px" },
                borderRadius: "8px",
                "& .MuiButton-endIcon": { transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)" },
                "&:hover": { backgroundColor: "#0b2a66" },
                "&:hover .MuiButton-endIcon": { transform: "translateX(6px)" },
              }}
            >
              View All SPM Products
            </Button>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

export default ProductsSection;