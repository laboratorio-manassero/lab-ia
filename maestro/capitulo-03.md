# Capítulo 3: Operador Espectral de Dilación y Diagonalización de Mellin

## 3.1 Definición (El Operador Espectral de Multiplicación)
Sea $\mathcal{H}_{\gamma} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert de funciones complejas de cuadrado integrable sobre la recta real respecto a la medida de Lebesgue $d\gamma$. Definimos el operador lineal no acotado de multiplicación por la variable independiente $M: \mathcal{D}(M) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ mediante la asignación:
$$(M \psi)(\gamma) := \gamma \, \psi(\gamma),$$
con dominio denso formalmente definido por:
$$\mathcal{D}(M) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}.$$

---

## 3.2 Teorema (Diagonalización del Generador Infinitesimal de Dilaciones)
Considérese el generador infinitesimal de dilaciones escaladas $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$, con $J = (0, \infty)$ y dominio $\mathcal{D}(A_0) = C_c^\infty(J)$, definido por el operador diferencial de primer orden:
$$A_0 \varphi(x) = i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$
La transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ diagonaliza el operador $A_0$, satisfaciendo la relación de equivalencia unitaria:
$$\mathcal{M}_{1/2} A_0 \mathcal{M}_{1/2}^* = M \restriction_{\mathcal{M}_{1/2}(\mathcal{D}(A_0))}.$$
Consecuentemente, la clausura $A = \overline{A_0}$ es un operador autoadjunto en $L^2(J, dx)$ con espectro puramente continuo $\sigma(A) = \mathbb{R}$.

### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de la transformada de Mellin ponderada $\mathcal{M}_{1/2}$ sobre la imagen $A_0 \varphi$:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty i \left( x \varphi'(x) + \frac{1}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Descomponiendo el integrando en dos términos:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \frac{i}{\sqrt{2\pi}} \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx + \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Integrando por partes la primera integral sobre el soporte compacto $\operatorname{supp}(\varphi) \subset (0, \infty)$, los términos de frontera se anulan idénticamente:
$$\int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = -\left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = -\left( \frac{1}{2} + i \gamma \right) \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Sustituyendo este desarrollo en la identidad original:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = i \left( -\frac{1}{2} - i \gamma \right) (\mathcal{M}_{1/2} \varphi)(\gamma) + \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma) = (M \mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que $\mathcal{M}_{1/2}$ es un isomorfismo unitario por el Teorema 2.3 y $M$ con dominio $\mathcal{D}(M)$ es un operador de multiplicación autoadjunto en $L^2(\mathbb{R}, d\gamma)$ cuyo espectro continuo es la imagen de la función identidad $\sigma(M) = \mathbb{R}$, se deduce por equivalencia unitaria que $A = \mathcal{M}_{1/2}^* M \mathcal{M}_{1/2}$ es autoadjunto en $L^2(J, dx)$ y $\sigma(A) = \mathbb{R}$. ◼