const path = require("node:path");
const fs = require("node:fs");
const { randomBytes } = require("node:crypto");
const multer = require("multer");

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.resolve(__dirname, "../../uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// El tipo se decide por los primeros bytes del archivo: ni el nombre ni el
// Content-Type que manda el cliente son confiables.
function detectExtension(buffer) {
  if (buffer.length < 12) return null;
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return ".jpg";
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ".png";
  if (buffer.toString("latin1", 0, 4) === "RIFF" && buffer.toString("latin1", 8, 12) === "WEBP") return ".webp";
  return null;
}

const receive = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 20, fieldSize: 64 * 1024 }
}).single("image");

function upload(req, res, next) {
  receive(req, res, (error) => {
    if (error) return next(error);
    if (req.file) {
      req.file.safeExtension = detectExtension(req.file.buffer);
      if (!req.file.safeExtension) {
        return res.status(400).json({ error: "Solo se permiten imagenes JPG, PNG o WEBP." });
      }
    }
    return next();
  });
}

// Se escribe en disco solo cuando el resto de la solicitud ya fue validado.
async function saveUploadedFile(file) {
  const name = randomBytes(16).toString("hex") + file.safeExtension;
  await fs.promises.writeFile(path.join(UPLOAD_DIR, name), file.buffer, { flag: "wx" });
  return "/uploads/" + name;
}

function removeUploadedFile(imagePath) {
  if (typeof imagePath !== "string" || !imagePath.startsWith("/uploads/")) return;
  fs.unlink(path.join(UPLOAD_DIR, path.basename(imagePath)), () => {});
}

module.exports = { upload, saveUploadedFile, UPLOAD_DIR, removeUploadedFile };
