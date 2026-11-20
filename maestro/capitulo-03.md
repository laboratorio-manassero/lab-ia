# Capítulo 3: Operadores de Dilación Infinitesimal y Autoadjunticidad en el Dominio Transformado

## 3.1 El Operador de Dilación Infinitesimal
En la representación transformada de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$ obtenida mediante el isomorfismo unitario $W$ del Capítulo 2, consideramos la acción del grupo de Lie uniparamétrico de traslaciones $\{V(\tau)\}_{\tau \in \mathbb{R}}$ definido por $(V(\tau) h)(t) = h(t - \tau)$ para $h \in L^2(\mathbb{R}, dt)$.

### Definición 3.1 (Generador Infinitesimal de Traslación)
Definimos el operador lineal no acotado $A_0: \mathcal{D}(A_0) \subset L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(\mathbb{R})$ mediante la acción diferencial:
$$A_0 h(t) := -i \frac{dh}{dt}(t), \quad h \in C_c^\infty(\mathbb{R}).$$
Su clausura en $L^2(\mathbb{R}, dt)$ se denota por $A = \overline{A_0}$.

---

## 3.2 Estructura Espectral y Autoadjunticidad
Analizamos las propiedades espectrales de $A$ y su diagonalización explícita mediante la transformada de Fourier $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$.

### Teorema 3.1 (Autoadjunticidad y Diagonalización del Generador)
El operador $A = \overline{A_0}$ es autoadjunto en $L^2(\mathbb{R}, dt)$ con dominio de Sobolev $\mathcal{D}(A) = H^1(\mathbb{R})$. Además, $A$ es unitariamente equivalente al operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$ a través de la transformada de Fourier:
$$\mathcal{F} A \mathcal{F}^{-1} = M_\gamma, \quad (M_\gamma \psi)(\gamma) = \gamma \psi(\gamma),$$
con espectro puramente continuo $\sigma(A) = \sigma_{\operatorname{cont}}(A) = \mathbb{R}$.

#### Demostración
Sean $h, g \in C_c^\infty(\mathbb{R})$. Mediante integración por partes en el soporte compacto común, el producto escalar satisface:
$$\langle A_0 h, g \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \left(-i \frac{dh}{dt}(t)\right) \overline{g(t)} \, dt = i \int_{-\infty}^\infty h(t) \overline{\frac{dg}{dt}(t)} \, dt = \int_{-\infty}^\infty h(t) \overline{\left(-i \frac{dg}{dt}(t)\right)} \, dt = \langle h, A_0 g \rangle_{L^2(\mathbb{R})}.$$
Por lo tanto, $A_0$ es simétrico.

Aplicando la transformada de Fourier $\mathcal{F}$ sobre $A_0 h$ para $h \in C_c^\infty(\mathbb{R})$:
$$\mathcal{F}(A_0 h)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty \left(-i h'(t)\right) e^{i \gamma t} \, dt = \frac{i}{\sqrt{2\pi}} \int_{-\infty}^\infty h(t) \frac{d}{dt}\left(e^{i \gamma t}\right) \, dt = \gamma (\mathcal{F} h)(\gamma).$$
Así, $\mathcal{F} A_0 \mathcal{F}^{-1} \subset M_\gamma$. Dado que el operador de multiplicación $M_\gamma$ con dominio $\mathcal{D}(M_\gamma) = \{\psi \in L^2(\mathbb{R}) \mid \gamma \psi(\gamma) \in L^2(\mathbb{R})\}$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$ y $\mathcal{F}(C_c^\infty(\mathbb{R}))$ es su núcleo esencial, la clausura $A = \overline{A_0} = \mathcal{F}^{-1} M_\gamma \mathcal{F}$ es un operador autoadjunto con dominio $\mathcal{D}(A) = H^1(\mathbb{R})$ y espectro $\sigma(A) = \operatorname{im}(\gamma) = \mathbb{R}$. ◼