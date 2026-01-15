# Prolifi Tech - Entitlement Management System

A sophisticated feature entitlement configuration system built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## 🎯 Project Overview

This application allows administrators to configure feature entitlements for subscription plans with complex business rules including:
- 4 feature types (Boolean, Metered Allowance, Metered Consumption, Pre-paid Credit)
- 3 entitlement modes (Fixed, Variable, Pay-as-you-go)
- 6 extension options when entitlements are exhausted
- 40+ configuration scenarios based on business decision matrix

## ✨ Features

### Core Functionality
- ✅ Multi-feature plan configuration
- ✅ Dynamic form rendering based on feature type
- ✅ Smart business logic with decision matrix
- ✅ Progress tracking across features
- ✅ Real-time validation
- ✅ Configuration summaries
- ✅ Auto-navigation between features

### Entitlement Modes
1. **Fixed Mode** - Set specific quantities
2. **Variable Mode** - Allow customer selection with pricing
3. **Pay-as-you-go Mode** - Usage-based billing with milestones

### Extension Rules (When Entitlements Exhausted)
1. User can extend entitlement (manual)
2. Auto extend entitlement (automatic)
3. Buy Add-on (purchase)
4. Auto-Extend with Add-on
5. Pay as you go (as extension)
6. Switch Plan (upgrade/downgrade)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm or npm

### Installation

1. **Clone the project**
```bash
git clone https://github.com/jmosesx86/profili-entitlement.git
cd prolifi-entitlement
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Run development server**
```bash
pnpm dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 🎮 Usage Guide

### 1. Add Features
- Click "Add Features" button
- Select features from modal
- Click "Add to Package"

### 2. Configure Entitlements
- Click feature in list
- Click "+ Set Entitlements"
- Select mode (Fixed/Variable/PAYG)
- Fill form and save

### 3. Configure Extension Rules
- Click "+ Set Entitlements Exhaustion Rule"
- Select extension rule
- Configure options
- Save settings

### 4. Navigate & Complete
- Click "Continue" for next feature
- Green dots = configured
- Red dots = needs configuration
- Progress bar shows completion

## 📊 Code Statistics

- **Total Lines**: ~5,330 production code
- **Components**: 30+
- **Type Definitions**: Complete TypeScript coverage
- **Business Rules**: 40+ scenarios in decision matrix

## 🛠️ Development

```bash
pnpm dev      # Development server
pnpm build    # Production build
pnpm start    # Start production
pnpm lint     # Lint code
```

## 👤 Author

Submitted by: Emmanuel Moses
Date: January 2026

## 📄 License

Proprietary - Prolifi Tech

---

**Built for Prolifi Tech Front-End Engineer Assessment**