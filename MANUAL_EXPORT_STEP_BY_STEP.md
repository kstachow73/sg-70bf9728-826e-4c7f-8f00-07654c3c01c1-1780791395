# 📋 Manual Export Step-by-Step Guide

## 🎯 **COMPLETE MANUAL EXPORT PROCESS**

Since you can see all files in the Softgen code editor, here's the systematic approach to copy your entire project manually.

## **STEP 1: Create Project Folder Structure**

Create this exact folder structure on your computer:

```
a-healthier-you-counseling/
├── package.json
├── README.md
├── next.config.mjs
├── .gitignore
├── tailwind.config.ts
├── tsconfig.json
├── components.json
├── postcss.config.mjs
├── next-env.d.ts
├── vercel.json
├── ecosystem.config.js
├── middleware.ts
├── DEPLOYMENT.md
├── LICENSE
├── CONTRIBUTING.md
├── GITHUB_EXPORT_COMPLETE_GUIDE.md
├── public/
│   ├── manifest.json
│   ├── images/
│   │   └── logos/
│   └── (image files)
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── chatbot/
│   │   ├── scheduling/
│   │   ├── testimonials/
│   │   ├── seo/
│   │   ├── accessibility/
│   │   ├── wellness/
│   │   ├── (and all other component folders)
│   ├── pages/
│   │   ├── api/
│   │   ├── blog/
│   │   ├── resources/
│   │   ├── services/
│   │   ├── testimonials/
│   │   ├── tools/
│   │   └── (all page files)
│   ├── styles/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── config/
│   ├── integrations/
│   ├── data/
│   └── docs/
├── docs/
├── static-html-pages/
└── logs/
```

## **STEP 2: Copy Root Configuration Files**

### **Files Currently Open (Copy These First):**

1. **package.json** ✅ (Copy from open tab)
2. **README.md** ✅ (Copy from open tab)
3. **next.config.mjs** ✅ (Copy from open tab)
4. **tailwind.config.ts** ✅ (Copy from open tab)
5. **tsconfig.json** ✅ (Copy from open tab)
6. **components.json** ✅ (Copy from open tab)
7. **postcss.config.mjs** ✅ (Copy from open tab)
8. **.gitignore** ✅ (Copy from open tab)
9. **src/pages/index.tsx** ✅ (Copy from open tab)
10. **src/pages/_app.tsx** ✅ (Copy from open tab)

### **Additional Root Files to Copy:**

Open these files in Softgen editor and copy:
- `next-env.d.ts`
- `ecosystem.config.js`
- `middleware.ts`
- `vercel.json`

## **STEP 3: Copy Core Application Files**

### **Essential Pages (src/pages/):**
1. `_document.tsx`
2. `404.tsx`
3. `about.tsx`
4. `services.tsx`
5. `resources.tsx`
6. `blog.tsx`
7. `contact.tsx`
8. `faq.tsx`
9. `telehealth.tsx`
10. `therapy-approaches.tsx`

### **API Routes (src/pages/api/):**
1. `hello.ts`
2. `testimonials.ts`
3. `intake.ts`
4. `validate-sp-url.ts`
5. `simplepractice/availability.ts`

### **Dynamic Pages:**
1. `blog/[slug].tsx`
2. `blog/category/[category].tsx`
3. `blog/tag/[tag].tsx`
4. `resources/michigan.tsx`
5. `services/depression-anxiety.tsx`
6. `services/transgender-care.tsx`

## **STEP 4: Copy Layout Components**

### **Layout Components (src/components/layout/):**
1. `Layout.tsx`
2. `Header.tsx`
3. `Footer.tsx`
4. `AnnouncementBanner.tsx`
5. `Logo.tsx`

## **STEP 5: Copy UI Components**

### **Shadcn/UI Components (src/components/ui/):**
Copy all 50+ files:
1. `accordion.tsx`
2. `alert.tsx`
3. `alert-dialog.tsx`
4. `avatar.tsx`
5. `badge.tsx`
6. `button.tsx`
7. `card.tsx`
8. `checkbox.tsx`
9. `dialog.tsx`
10. `dropdown-menu.tsx`
... (and all other UI components)

## **STEP 6: Copy Feature Components**

### **Home Components (src/components/home/):**
1. `Hero.tsx`
2. `Services.tsx`
3. `About.tsx`
4. `Contact.tsx`
5. `FAQ.tsx`
6. `BlogPreview.tsx`
7. `TrustBadges.tsx`
8. `VideoIntroduction.tsx`
... (all home components)

### **Chatbot System (src/components/chatbot/):**
1. `Chatbot.tsx`
2. `config.tsx`
3. `ActionProvider.ts`
4. `MessageParser.ts`
5. `BotAvatar.tsx`
6. `handlers/` (all handler files)
7. `widgets/` (all widget files)
8. `types/` (type files)

### **Other Component Directories:**
- `scheduling/` (7 files)
- `testimonials/` (8 files)
- `seo/` (15 files)
- `accessibility/` (8 files)
- `wellness/` (15 files)
- `assessments/` (4 files)
- `blog/` (5 files)
- `interactive/` (8 files)
- `personalization/` (multiple files)
- `analytics/` (2 files)
- `security/` (3 files)
- `optimization/` (8 files)

## **STEP 7: Copy Supporting Files**

### **Hooks (src/hooks/):**
1. `use-toast.ts`
2. `use-mobile.tsx`
3. `useTherapistInfo.tsx`
4. `useImageLoading.tsx`
5. `useLocalStorage.tsx`
6. `useOptimizedPerformance.tsx`

### **Library Files (src/lib/):**
1. `utils.ts`
2. `analytics.ts`
3. `accessibility.ts`
4. `supabase.ts`
5. `validation.ts`
6. `rateLimit.ts`
7. `codeOptimizer.ts`

### **Services (src/services/):**
1. `testimonialService.ts`
2. `contactService.ts`
3. `newsletterService.ts`
4. `appointmentService.ts`

### **Types (src/types/):**
1. `schema.ts`
2. `chatbot.ts`

### **Utils (src/utils/):**
1. `clientUtils.ts`
2. `dateUtils.ts`
3. `therapistValidation.ts`
4. `performanceUtils.ts`
5. `ssrSafetyWatchdog.ts`
6. `performanceOptimizer.ts`
7. `codeSplitting.ts`

### **Configuration (src/config/):**
1. `therapistInfo.ts`
2. `siteConfig.ts`

### **Styles (src/styles/):**
1. `globals.css`
2. `light-sage.css`
3. `unified-theme.css`

### **Integrations (src/integrations/):**
1. `supabase/client.ts`
2. `supabase/types.ts`

### **Data (src/data/):**
1. `blogPosts.ts`

## **STEP 8: Copy Public Assets**

### **Public Folder (public/):**
1. `manifest.json`
2. All image files (.webp, .png, etc.)
3. `images/logos/` (SVG files)
4. `thread.docx`

## **STEP 9: Copy Documentation**

### **Documentation (docs/):**
1. `google-search-console-setup.md`
2. `supabase-setup.sql`

### **Static HTML Pages:**
1. All `.html` files in root
2. All files in `static-html-pages/`
3. `website-index.json`
4. `website-static-pages.tar.gz`

## **STEP 10: Copy Additional Files**

### **Root Documentation:**
1. `DEPLOYMENT.md`
2. `LICENSE`
3. `CONTRIBUTING.md`
4. `GITHUB_EXPORT_GUIDE.md`

### **Logs (logs/):**
1. `err.log`
2. `out.log`

## **🚀 AFTER COPYING ALL FILES**

### **Run Git Commands:**

```bash
# Navigate to your project folder
cd a-healthier-you-counseling

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: A Healthier You Counseling website

- Complete Next.js 14 therapy website
- Supabase integration for backend  
- 200+ React components including chatbot, assessments
- SEO optimized with schema markup
- WCAG 2.1 AA accessibility compliant
- Mobile-responsive design
- Professional documentation"

# Set main branch
git branch -M main

# Add remote origin
git remote add origin https://github.com/kstachow73/a-healthier-you-counseling-website.git

# Push to GitHub
git push -u origin main
```

## **✅ VERIFICATION CHECKLIST**

- [ ] All 200+ files copied
- [ ] Folder structure matches original
- [ ] All configuration files included
- [ ] All component directories copied
- [ ] All pages and API routes included
- [ ] Public assets copied
- [ ] Documentation included
- [ ] Git repository initialized
- [ ] Files pushed to GitHub successfully

## **📞 NEED HELP?**

If you need assistance with any step:
1. **File not found** - Check the file tree in Softgen
2. **Copy errors** - Ensure proper file encoding (UTF-8)
3. **Git issues** - Verify Git is installed and GitHub repo exists
4. **Missing files** - Cross-reference with the complete file tree

---

**Your complete therapy website will be exported to GitHub! 🎉**