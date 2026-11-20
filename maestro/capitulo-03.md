# Capítulo 3: Representación Espectral del Operador de Dilatación

## 3.1 El Operador de Multiplicación Espectral
En el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$ derivado del análisis de Mellin-Fourier sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, se define el operador de multiplicación libre $A: \mathcal{D}(A) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ sobre el dominio denso:
$$\mathcal{D}(A) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \; \middle| \; \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
mediante la regla de asignación puntual $(A \psi)(\gamma) := \gamma \psi(\gamma)$ para casi todo $\gamma \in \mathbb{R}$.

---

## 3.2 Equivalencia Unitaria del Generador de Dilataciones
Consideramos el operador diferencial simétrico $D_0: C_c^\infty(J) \subset L^2(J, dx) \to L^2(J, dx)$ definido por:
$$D_0 \varphi(x) = -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

### Teorema 3.1 (Diagonalización de Mellin y Autoadjunticidad)
La clausura $D = \overline{D_0}$ en el espacio de Hilbert $L^2(J, dx)$ es un operador autoadjunto con espectro puramente continuo $\sigma(D) = \mathbb{R}$. Además, $D$ satisface la equivalencia unitaria exacta:
$$D = \mathcal{M}_{1/2}^* A \mathcal{M}_{1/2},$$
donde $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ es la transformada de Mellin ponderada unitaria.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Evaluamos la transformada de Mellin ponderada $\mathcal{M}_{1/2}$ sobre el elemento $D_0 \varphi$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Descomponiendo la integral en dos sumandos, la primera integral satisface:
$$-i \int_0^\infty x \varphi'(x) x^{-\frac{1}{2} + i \gamma} \, dx = -i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx.$$
Dado que $\varphi \in C_c^\infty(J)$, el soporte de $\varphi$ es un conjunto compacto contenido en $(0,\infty)$, por lo que los términos de frontera se anulan estrictamente al aplicar integración por partes:
$$-i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( \frac{i}{2} - \gamma \right) \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Sumando el término equivalente proveniente del segundo sumando, $-\frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma)$, se concluye que:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \left( \frac{i}{2} - \gamma \right) (\mathcal{M}_{1/2} \varphi)(\gamma) + \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma) = (A \mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que $\mathcal{M}_{1/2} C_c^\infty(J)$ constituye un subespacio denso en $\mathcal{D}(A)$ y el operador multiplicativo $A$ determinado por la función real continua $\lambda(\gamma) = \gamma$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$ con espectro $\sigma(A) = \mathbb{R}$, la relación de conjugación unitaria $D = \mathcal{M}_{1/2}^* A \mathcal{M}_{1/2}$ garantiza que $D = \overline{D_0}$ es autoadjunto y $\sigma(D) = \mathbb{R}$. ◼