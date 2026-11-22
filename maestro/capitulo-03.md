# Capítulo 3: El Operador Generador de Dilataciones y su Diagonalización Espectral

## 3.1 El Generador Infinitesimal de Dilataciones
En el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, consideramos el operador diferencial de primer orden $D_0: \mathcal{D}(D_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(D_0) = C_c^\infty(J)$, definido expresamente por:
$$D_0 \varphi(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad x \in J.$$

### Definición 3.1 (Representación Logarítmica del Generador)
Sea $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ el isomorfismo unitario logarítmico definido en el Teorema 2.1. El operador transformado $\tilde{D}_0 := W D_0 W^{-1}$ sobre el dominio $\mathcal{D}(\tilde{D}_0) = C_c^\infty(\mathbb{R}) \subset L^2(\mathbb{R}, dt)$ es el operador de momento simétrico:
$$\tilde{D}_0 h(t) = -i \frac{dh}{dt}(t), \quad h \in C_c^\infty(\mathbb{R}).$$

---

## 3.2 Diagonalización Espectral y Autoadjunción
Estudiamos la acción de la transformada de Mellin en la línea crítica $\mathcal{M}_{1/2}$ sobre el operador $D_0$.

### Teorema 3.1 (Equivalencia Espectral e Isomorfismo de Diagonalización)
La transformada de Mellin $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ diagonaliza el operador $D_0$. Para todo $\varphi \in C_c^\infty(J)$, se verifica la identidad exacta:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma), \quad \gamma \in \mathbb{R}.$$
Por consiguiente, la clausura $D = \overline{D_0}$ es un operador autoadjunto en $L^2(J, dx)$ con espectro puramente continuo $\sigma(D) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de $\mathcal{M}_{1/2}$ dada en el Teorema 2.3 e integrando por partes en el intervalo $(0, \infty)$:
$$\sqrt{2\pi} (\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Evaluamos el primer sumando mediante integración por partes. Puesto que $\varphi \in C_c^\infty(J)$, los términos de frontera se anulan idénticamente en $0$ y en $\infty$:
$$-i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( \frac{i}{2} - \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sumando la contribución del segundo término $-\frac{i}{2} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx$, obtenemos:
$$\sqrt{2\pi} (\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \left( \frac{i}{2} - \gamma - \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Dividiendo ambos lados por $\sqrt{2\pi}$, obtenemos $(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma)$.

Por el Teorema 2.3, $\mathcal{M}_{1/2}$ es unitario. Así, $D_0$ es unitariamente equivalente al operador de multiplicación $M_\gamma g(\gamma) = \gamma g(\gamma)$ en $C_c^\infty(\mathbb{R}) \subset L^2(\mathbb{R}, d\gamma)$. Como la clausura del operador de multiplicación por la variable real es autoadjunta en $L^2(\mathbb{R}, d\gamma)$, se concluye que $D = \overline{D_0}$ es autoadjunto y su espectro satisface $\sigma(D) = \mathbb{R}$.

En conclusión, queda establecida de forma rigurosa y autocontenida la estructura espectral continua del generador de dilataciones. ◼