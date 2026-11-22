# Capítulo 3: Operador de Dilatación e Invariancia Espectral en la Línea Crítica

## 3.1 El Generador Infinitesimal de Dilataciones
En el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ sobre el intervalo $J = (0, \infty)$, consideramos el operador diferencial $D_0: C_c^\infty(J) \subset \mathcal{H}_0 \to \mathcal{H}_0$ definido formalmente por:
$$D_0 \varphi(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

### Definición 3.1 (Dominio de Multiplicación Espectral)
Definimos el espacio espectral $\mathcal{H}_{\operatorname{spec}} = L^2(\mathbb{R}, d\gamma)$ y el operador de multiplicación por la variable real $M_\gamma: \mathcal{D}(M_\gamma) \subset \mathcal{H}_{\operatorname{spec}} \to \mathcal{H}_{\operatorname{spec}}$ con dominio maximal:
$$\mathcal{D}(M_\gamma) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\Big|\; \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
cuya regla de asignación es $(M_\gamma \psi)(\gamma) = \gamma \psi(\gamma)$ para todo $\gamma \in \mathbb{R}$.

---

## 3.2 Diagonalización de Mellin-Fourier del Generador de Dilataciones

### Teorema 3.1 (Equivalencia Unitaria y Autoadjunción)
La clausura $D = \overline{D_0}$ es un operador autoadjunto en $L^2(J, dx)$ unitariamente equivalente a $M_\gamma$ mediante el isomorfismo de Mellin-Fourier $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$, cumpliendo la relación:
$$\mathcal{M}_{1/2} D \mathcal{M}_{1/2}^* = M_\gamma.$$
En particular, el espectro de $D$ es puramente continuo y satisface $\sigma(D) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición del isomorfismo $\mathcal{M}_{1/2}$, evaluamos la transformada sobre $D_0 \varphi$ en el punto $\gamma \in \mathbb{R}$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer sumando sobre el intervalo $(0, \infty)$, donde los términos de frontera se anulan idénticamente debido a que $\operatorname{supp}(\varphi) \subset (0, \infty)$ es compacto, obtenemos:
$$-i \int_0^\infty x \varphi'(x) x^{-\frac{1}{2} + i \gamma} \, dx = i \int_0^\infty \varphi(x) \frac{d}{dx}\left( x^{\frac{1}{2} + i \gamma} \right) dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo este resultado en la transformada de Mellin original:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \left( i \left(\frac{1}{2} + i \gamma\right) - \frac{i}{2} \right) (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma \, (\mathcal{M}_{1/2} \varphi)(\gamma) = (M_\gamma \mathcal{M}_{1/2} \varphi)(\gamma).$$
Así, $D_0$ es simétrico y esencialmente autoadjunto en $C_c^\infty(J)$. Puesto que $M_\gamma$ es autoadjunto en $\mathcal{D}(M_\gamma)$, se deduce que $D = \overline{D_0} = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ es autoadjunto con espectro $\sigma(D) = \mathbb{R}$. ◼