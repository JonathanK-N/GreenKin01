"""
GreenKin — Flask Application
Habitons dignement la terre
"""
import os
from flask import Flask, render_template, request, jsonify

app = Flask(__name__,
            static_folder='static',
            template_folder='templates')

app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'greenkin-secret-2026')


@app.route('/')
def index():
    """Page d'accueil GreenKin."""
    return render_template('index.html')


@app.route('/api/contact', methods=['POST'])
def contact():
    """API endpoint pour le formulaire de contact."""
    data = request.get_json()
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    subject = data.get('subject', '').strip()
    message = data.get('message', '').strip()

    if not all([name, email, subject, message]):
        return jsonify({'success': False, 'message': 'Tous les champs sont requis.'}), 400

    # Log the contact (in production, send email or store in DB)
    print(f"[Contact] {name} ({email}) — {subject}: {message}")

    return jsonify({'success': True, 'message': 'Message envoyé avec succès!'})


@app.route('/offline')
def offline():
    """Page hors-ligne pour la PWA."""
    return render_template('offline.html')


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    app.run(host='0.0.0.0', port=port, debug=debug)
