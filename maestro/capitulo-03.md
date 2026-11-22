# Capítulo 3: Diagonalización Espectral del Generador de Dilataciones

## 3.1 El Operador de Dilatación Infinitesimal
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos el operador diferencial de dilatación infinitesimal $D_0: \mathcal{D}(D_0) \subset \mathcal{H}_0 \to \mathcal{H}_0$ con dominio denso $\mathcal{D}(D_0) = C_c^\infty(J)$ mediante la expresión formal:
$$(D_0 \varphi)(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad x \in J.$$

### Definición 3.1 (Extensión Autoadjunta del Operador de Dilatación)
Denotamos por $D = \overline{D_0}$ la clausura del operador simétrico $D_0$ en $\mathcal{H}_0$, cuyo dominio $\mathcal{D}(D) \subset \mathcal{H}_0$ queda caracterizado por la norma del gráfico en el espacio de Sobolev ponderado equivalente.

---

## 3.2 Diagonalización Espectral por la Transformada de Mellin
Sea $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ el isomorfismo unitario de Mellin-Fourier en la línea crítica definido en el Capítulo 2.

### Teorema 3.1 (Diagonalización Espectral y Autoadjunción de $D$)
El operador $D = \overline{D_0}$ es unitariamente equivalente al operador de multiplicación $M_\gamma$ por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$, definido por $(M_\gamma h)(\gamma) = \gamma h(\gamma)$ con dominio maximal $\mathcal{D}(M_\gamma) = \{ h \in L^2(\mathbb{R}) \mid \gamma h(\gamma) \in L^2(\mathbb{R}) \}$. En consecuencia, $D$ es un operador autoadjunto en $\mathcal{H}_0$ con espectro puramente continuo $\sigma(D) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Evaluamos la acción de la transformada de Mellin $\mathcal{M}_{1/2}$ sobre el operador $D_0 \varphi$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer sumando de la integral:
$$-i \int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx,$$
donde el término de frontera se anula idénticamente debido a que $\operatorname{supp}(\varphi) \subset (0, \infty)$ es un conjunto compacto.

Sustituyendo esta identidad en la transformada de Mellin ponderada:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \left[ i \left( \frac{1}{2} + i \gamma \right) - \frac{i}{2} \right] \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Por consiguiente, la relación de conjugación $\mathcal{M}_{1/2} D_0 \mathcal{M}_{1/2}^{-1} = M_\gamma$ se verifica sobre el subespacio denso $\mathcal{M}_{1/2}(C_c^\infty(J)) = C_c^\infty(\mathbb{R})$. Dado que el operador de multiplicación por una variable real continua es autoadjunto en $\mathcal{D}(M_\gamma)$, su clausura coincide con la de $D_0$, concluyendo que $D = \overline{D_0}$ es autoadjunto y que su espectro continuo satisface $\sigma(D) = \mathbb{R}$. ◼