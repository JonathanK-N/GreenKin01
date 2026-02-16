"""
Script pour télécharger des images pour les projets GreenKin
Ce script vous aide à trouver et télécharger des images appropriées
"""

import webbrowser
import time

# Définition des images nécessaires avec leurs recherches
images_needed = {
    "Projet Pavés en Plastique": [
        {
            "filename": "plastic-pavers-production.jpg",
            "search_terms": [
                "plastic pavers production africa",
                "recycled plastic bricks manufacturing",
                "eco bricks production"
            ],
            "description": "Image principale montrant la production de pavés en plastique"
        },
        {
            "filename": "plastic-melting.jpg",
            "search_terms": [
                "melting plastic recycling process",
                "plastic waste melting machine"
            ],
            "description": "Processus de fonte du plastique"
        },
        {
            "filename": "plastic-pavers-finished.jpg",
            "search_terms": [
                "recycled plastic paving stones finished",
                "plastic pavers installed"
            ],
            "description": "Pavés écologiques terminés"
        },
        {
            "filename": "plastic-pavers-molding.jpg",
            "search_terms": [
                "plastic pavers molding process",
                "paver mold production"
            ],
            "description": "Processus de moulage des pavés"
        }
    ],
    "Projet Pyrolyse": [
        {
            "filename": "pyrolysis-plant.jpg",
            "search_terms": [
                "small scale pyrolysis plant",
                "mini pyrolysis reactor waste plastic",
                "plastic to fuel machine"
            ],
            "description": "Mini-usine de pyrolyse"
        },
        {
            "filename": "pyrolysis-reactor.jpg",
            "search_terms": [
                "pyrolysis reactor operation",
                "pyrolysis machine working flames"
            ],
            "description": "Réacteur pyrolytique en fonctionnement"
        },
        {
            "filename": "pyrolysis-fuel.jpg",
            "search_terms": [
                "pyrolysis oil diesel output",
                "plastic to fuel product"
            ],
            "description": "Carburant produit par pyrolyse"
        }
    ]
}

# Sites de recherche d'images
image_sites = {
    "Unsplash": "https://unsplash.com/s/photos/",
    "Pexels": "https://www.pexels.com/search/",
    "Pixabay": "https://pixabay.com/images/search/",
    "Google Images": "https://www.google.com/search?tbm=isch&q="
}

def open_search(site_name, site_url, search_term):
    """Ouvre une recherche d'image dans le navigateur"""
    url = site_url + search_term.replace(" ", "+")
    print(f"\n🔍 Ouverture de {site_name} pour: {search_term}")
    webbrowser.open(url)
    time.sleep(2)  # Pause pour éviter d'ouvrir trop d'onglets à la fois

def main():
    print("=" * 70)
    print("🌍 GREENKIN - Assistant de téléchargement d'images")
    print("=" * 70)
    print("\nCe script va ouvrir des recherches d'images dans votre navigateur.")
    print("Téléchargez les images qui correspondent le mieux à chaque projet.\n")
    
    input("Appuyez sur ENTRÉE pour commencer...")
    
    for project_name, images in images_needed.items():
        print(f"\n{'=' * 70}")
        print(f"📁 {project_name}")
        print(f"{'=' * 70}")
        
        for img in images:
            print(f"\n📸 Image: {img['filename']}")
            print(f"   Description: {img['description']}")
            print(f"\n   Termes de recherche suggérés:")
            
            for i, term in enumerate(img['search_terms'], 1):
                print(f"   {i}. {term}")
            
            choice = input(f"\n   Ouvrir les recherches pour cette image? (o/n): ").lower()
            
            if choice == 'o':
                # Ouvrir Unsplash et Pexels pour chaque terme
                for term in img['search_terms'][:2]:  # Limiter à 2 termes pour ne pas surcharger
                    open_search("Unsplash", image_sites["Unsplash"], term)
                    open_search("Pexels", image_sites["Pexels"], term)
                
                print(f"\n   ✅ Recherches ouvertes pour {img['filename']}")
                print(f"   💾 Téléchargez l'image et sauvegardez-la comme: {img['filename']}")
                print(f"   📂 Dans le dossier: images/")
                
                input("\n   Appuyez sur ENTRÉE quand vous avez téléchargé l'image...")
    
    print("\n" + "=" * 70)
    print("✅ TERMINÉ!")
    print("=" * 70)
    print("\nVérifiez que toutes les images sont dans le dossier 'images/'")
    print("Puis ouvrez index.html dans votre navigateur pour voir le résultat.")
    print("\n🌍 #HabitonsDignementLaTerre")

if __name__ == "__main__":
    main()
