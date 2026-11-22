# Capítulo 3: Diagonalización Espectral del Generador de Dilataciones

## 3.1 El Operador Infinitesimal de Dilatación
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, se define el operador diferencial formal $D_0: \mathcal{D}(D_0) \subset L^2(J, dx) \to L^2(J, dx)$ sobre el dominio denso $\mathcal{D}(D_0) = C_c^\infty(J)$ mediante la expresión:
$$D_0 \varphi(x) := i x \frac{d\varphi}{dx}(x) + \frac{i}{2} \varphi(x), \quad \varphi \in C_c^\infty(J).$$

### Definición 3.1 (Generador Infinitesimal Formal de Dilataciones)
El operador $D_0$ representa el generador infinitesimal simétrico del grupo uniparamétrico de dilataciones sobre $\mathcal{H}_0$, dotado del producto escalar estándar $\langle f, g \rangle = \int_0^\infty f(x) \overline{g(x)} \, dx$.

---

## 3.2 Diagonalización mediante la Transformada de Mellin
Establecemos la representación espectral de $D_0$ bajo el isomorfismo unitario $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$.

### Teorema 3.1 (Representación Espectral de $D_0$)
Para toda función $\varphi \in \mathcal{D}(D_0) = C_c^\infty(J)$, la transformada de Mellin en la línea crítica satisface la identidad operatorial:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma), \quad \forall \gamma \in \mathbb{R}.$$
En consecuencia, la clausura $D = \overline{D_0}$ es un operador autoadjunto en $L^2(J, dx)$ unitariamente equivalente al operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$, poseyendo un espectro puramente continuo $\sigma(D) = \mathbb{R}$ sin valores propios ($\sigma_p(D) = \emptyset$).

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de $\mathcal{M}_{1/2}$ sobre la función $D_0 \varphi$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( i x \frac{d\varphi}{dx}(x) + \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Evaluamos el primer término mediante integración por partes sobre el soporte compacto $\operatorname{supp}(\varphi) \subset (0, \infty)$:
$$I_1 = \frac{i}{\sqrt{2\pi}} \int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx = -\frac{i}{\sqrt{2\pi}} \int_0^\infty \varphi(x) \frac{d}{dx} \left( x^{\frac{1}{2} + i \gamma} \right) dx$$
$$= -\frac{i}{\sqrt{2\pi}} \int_0^\infty \varphi(x) \left( \frac{1}{2} + i \gamma \right) x^{-\frac{1}{2} + i \gamma} \, dx = \left( -\frac{i}{2} + \gamma \right) (\mathcal{M}_{1/2} \varphi)(\gamma).$$
El segundo sumando satisface directamente:
$$I_2 = \frac{i}{2 \sqrt{2\pi}} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Sumando ambos términos, obtenemos la multiplicación por la variable dual:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = I_1 + I_2 = \left( -\frac{i}{2} + \gamma + \frac{i}{2} \right) (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que el operador de multiplicación por $\gamma$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$ y $\mathcal{M}_{1/2}$ es unitario, la extensión $D = \overline{D_0}$ es autoadjunta con espectro $\sigma(D) = \mathbb{R}$. ◼