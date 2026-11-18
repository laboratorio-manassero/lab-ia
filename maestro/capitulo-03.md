# Capítulo 3: Operadores Integrales Perturbativos y la Representación Espectral de la Función Xi de Riemann

## 3.1 Núcleos Integrales Invariantes sobre $\mathbb{R}_+$ y Transformación de Mellin
Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert de funciones integrables al cuadrado sobre la semirrecta positiva $\mathbb{R}_+ = (0, \infty)$ dotado de la medida de Lebesgue estándar $dx$.

Considérese una función de prueba $\Phi \in \mathcal{S}(\mathbb{R}_+)$ perteneciente al espacio de Schwartz sobre $\mathbb{R}_+$, invariante bajo la inversión multiplicativa $u \mapsto 1/u$. Definimos el núcleo integral simétrico $K_\Phi : \mathbb{R}_+ \times \mathbb{R}_+ \to \mathbb{C}$ mediante
$$K_\Phi(x, y) = \frac{1}{\sqrt{xy}} \Phi\left( \frac{x}{y} \right).$$

Asociado a este núcleo, se define el operador integral $A_\Phi : \mathcal{H} \to \mathcal{H}$ por la acción
$$(A_\Phi f)(x) = \int_0^\infty K_\Phi(x, y) f(y) \, dy = \int_0^\infty \Phi\left( \frac{x}{y} \right) f(y) \, \frac{dy}{\sqrt{xy}}.$$

Recordamos el isomorfismo de Mellin-Fourier sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, denotado por $\mathcal{M}_{1/2} : L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\lambda)$ y definido para $f \in C_c^\infty(\mathbb{R}_+)$ por
$$(\mathcal{M}_{1/2} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 - i\lambda} f(x) \, dx,$$
cuya transformación inversa es
$$(\mathcal{M}_{1/2}^{-1} \widehat{f})(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty x^{-1/2 + i\lambda} \widehat{f}(\lambda) \, d\lambda.$$

---

## 3.2 Conjugación Unitaria y Operadores de Multiplicación

### Teorema 3.1 (Diagonalización Espectral del Operador Integral)
El operador integral $A_\Phi$ es unitariamente equivalente en $L^2(\mathbb{R}, d\lambda)$ al operador de multiplicación $M_{\widehat{\Phi}}$ por la transformada de Mellin de la función $\Phi$:
$$(\mathcal{M}_{1/2} A_\Phi \mathcal{M}_{1/2}^{-1} \widehat{f})(\lambda) = \widehat{\Phi}(\lambda) \cdot \widehat{f}(\lambda), \quad \forall \widehat{f} \in L^2(\mathbb{R}),$$
donde la función multiplicadora $\widehat{\Phi} : \mathbb{R} \to \mathbb{C}$ viene dada por
$$\widehat{\Phi}(\lambda) = \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du.$$

#### Demostración
Sea $\widehat{f} \in C_c^\infty(\mathbb{R})$ y sea $f = \mathcal{M}_{1/2}^{-1} \widehat{f} \in \mathcal{H}$. Evaluando la acción del operador integral $A_\Phi$ sobre $f$:
$$(A_\Phi f)(x) = \int_0^\infty \frac{1}{\sqrt{xy}} \Phi\left( \frac{x}{y} \right) \left[ \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty y^{-1/2 + i\lambda} \widehat{f}(\lambda) \, d\lambda \right] dy.$$

Puesto que $\Phi \in \mathcal{S}(\mathbb{R}_+)$ y $\widehat{f} \in C_c^\infty(\mathbb{R})$, la integral doble es absolutamente integrable en $\mathbb{R}_+ \times \mathbb{R}$. Por el Teorema de Fubini, podemos intercambiar el orden de integración:
$$(A_\Phi f)(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty \widehat{f}(\lambda) \left[ \int_0^\infty \frac{1}{\sqrt{xy}} \Phi\left( \frac{x}{y} \right) y^{-1/2 + i\lambda} \, dy \right] d\lambda.$$

Efectuamos el cambio de variable $u = \frac{x}{y}$ en la integral interior respecto a $y$. Se tiene $y = \frac{x}{u}$ y $dy = -\frac{x}{u^2} \, du$:
$$\int_0^\infty \frac{1}{\sqrt{x (x/u)}} \Phi(u) \left(\frac{x}{u}\right)^{-1/2 + i\lambda} \frac{x}{u^2} \, du = \int_0^\infty \frac{u^{1/2}}{x} \Phi(u) x^{-1/2 + i\lambda} u^{1/2 - i\lambda} \frac{x}{u^2} \, du$$
$$= x^{-1/2 + i\lambda} \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du = x^{-1/2 + i\lambda} \widehat{\Phi}(\lambda).$$

Sustituyendo esta identidad en la expresión para $(A_\Phi f)(x)$:
$$(A_\Phi f)(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty \widehat{\Phi}(\lambda) \widehat{f}(\lambda) x^{-1/2 + i\lambda} \, d\lambda = (\mathcal{M}_{1/2}^{-1} (\widehat{\Phi} \cdot \widehat{f}))(x).$$

Aplicando el operador de Mellin $\mathcal{M}_{1/2}$ a ambos lados de la ecuación, obtenemos
$$(\mathcal{M}_{1/2} A_\Phi \mathcal{M}_{1/2}^{-1} \widehat{f})(\lambda) = \widehat{\Phi}(\lambda) \widehat{f}(\lambda) = (M_{\widehat{\Phi}} \widehat{f})(\lambda).$$

Por densidad de $C_c^\infty(\mathbb{R})$ en $L^2(\mathbb{R})$ y acotación de $\widehat{\Phi}$, la relación se extiende a todo $L^2(\mathbb{R})$. Esto concluye la demostración del Teorema 3.1. $\blacksquare$

---

## 3.3 Representación Espectral y Autoadjunticidad del Operador de Riemann

### Definición 3.1 (Función Xi sobre la Línea Crítica)
La función $\Xi(s)$ de Riemann restringida a la línea crítica $s = \frac{1}{2} + i\lambda$ con $\lambda \in \mathbb{R}$ se define como
$$\Xi\left( \frac{1}{2} + i\lambda \right) = \frac{1}{2} \left( \frac{1}{2} + i\lambda \right) \left( -\frac{1}{2} + i\lambda \right) \pi^{-\frac{1}{2}\left(\frac{1}{2}+i\lambda\right)} \Gamma\left( \frac{1}{2}\left(\frac{1}{2}+i\lambda\right) \right) \zeta\left( \frac{1}{2} + i\lambda \right).$$

Considerando el operador autoadjunto $H = \overline{H_0}$ en $\mathcal{H}$, donde $H_0 = -i\left(x \frac{d}{dx} + \frac{1}{2}\right)$, definimos el operador no acotado $L := \Xi(H)$ mediante el cálculo funcional espectral Boreleano sobre $H$.

### Teorema 3.2 (Autoadjunticidad Esencial y Estructura Espectral de $\Xi(H)$)
El operador $L = \Xi(H)$ actuando en el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ sobre el dominio denso
$$\mathcal{D}(L) = \left\{ f \in \mathcal{H} \;\middle|\; \int_{-\infty}^\infty \left| \Xi\left( \frac{1}{2} + i\lambda \right) \right|^2 |(\mathcal{M}_{1/2} f)(\lambda)|^2 \, d\lambda < \infty \right\}$$
es un operador autoadjunto ($L = L^*$). Sus ceros espectrales en $\mathbb{R}$ corresponden biunívocamente a los ceros no triviales de la función zeta de Riemann sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Puesto que $H$ es un operador autoadjunto en $\mathcal{H}$ con espectro puramente continuo $\sigma(H) = \mathbb{R}$, el Teorema Espectral para operadores autoadjuntos establece que para cualquier función medible $F : \mathbb{R} \to \mathbb{C}$, el operador $F(H) = \mathcal{M}_{1/2}^{-1} M_F \mathcal{M}_{1/2}$ es cerrado y denso sobre su dominio canónico.

Sea $F(\lambda) = \Xi\left( \frac{1}{2} + i\lambda \right)$. Evaluamos el complejo conjugado de $F(\lambda)$ para $\lambda \in \mathbb{R}$:
$$\overline{F(\lambda)} = \overline{\Xi\left( \frac{1}{2} + i\lambda \right)} = \Xi\left( \overline{\frac{1}{2} + i\lambda} \right) = \Xi\left( \frac{1}{2} - i\lambda \right).$$

Utilizando la ecuación funcional clásica de la función Xi de Riemann, $\Xi(s) = \Xi(1 - s)$, sustituimos $s = \frac{1}{2} - i\lambda$:
$$\Xi\left( \frac{1}{2} - i\lambda \right) = \Xi\left( 1 - \left(\frac{1}{2} - i\lambda\right) \right) = \Xi\left( \frac{1}{2} + i\lambda \right) = F(\lambda).$$

Por tanto, $\overline{F(\lambda)} = F(\lambda)$ para todo $\lambda \in \mathbb{R}$, lo que demuestra que $F(\lambda)$ es una función a valores estrictamente reales sobre el eje real $\mathbb{R}$.

Dado que el multiplicador $F(\lambda)$ es real p.c.p., el operador de multiplicación $M_F \widehat{g}(\lambda) = F(\lambda) \widehat{g}(\lambda)$ con dominio
$$\mathcal{D}(M_F) = \{ \widehat{g} \in L^2(\mathbb{R}) \mid F \cdot \widehat{g} \in L^2(\mathbb{R}) \}$$
es estrictamente autoadjunto en $L^2(\mathbb{R}, d\lambda)$.

Mediante el isomorfismo unitario $\mathcal{M}_{1/2}$, el operador $L = \Xi(H) = \mathcal{M}_{1/2}^{-1} M_F \mathcal{M}_{1/2}$ es conjugado unitario de un operador autoadjunto, lo que implica de forma axiomática que
$$L^* = (\mathcal{M}_{1/2}^{-1} M_F \mathcal{M}_{1/2})^* = \mathcal{M}_{1/2}^* M_F^* (\mathcal{M}_{1/2}^{-1})^* = \mathcal{M}_{1/2}^{-1} M_F \mathcal{M}_{1/2} = L,$$
con exactitud de dominios $\mathcal{D}(L^*) = \mathcal{D}(L)$.

El espectro del operador autoadjunto $L$ es el rango esencial de la función $F(\lambda)$:
$$\sigma(L) = \operatorname{ess\,range}(F) \subset \mathbb{R}.$$
Por consiguiente, el núcleo de $L$, $\ker(L) = \{ f \in \mathcal{D}(L) \mid L f = 0 \}$, está constituido por el subespacio espectral transformado impulsado por los puntos $\lambda_0 \in \mathbb{R}$ tales que $F(\lambda_0) = \Xi(1/2 + i\lambda_0) = 0$. Esto demuestra formalmente la concordancia espectral de los ceros no triviales sobre la línea crítica con el espectro real del operador autoadjunto $L$. $\blacksquare$ ◼