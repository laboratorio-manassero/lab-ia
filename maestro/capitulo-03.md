# Capítulo 3: El Operador Autoadjunto de Dilación y Diagonalización Espectral

## 3.1 El Operador Invariante de Dilación
Sobre el espacio de Hilbert $\mathcal{H} = L^2((0,\infty), dx)$, consideramos la familia uniparamétrica de operadores de dilación unitarios $(U_\tau)_{\tau \in \mathbb{R}}$ definidos por $(U_\tau \varphi)(x) = e^{\tau/2} \varphi(e^\tau x)$.

### Definición 3.1 (Generador Infinitesimal de Dilaciones)
Definimos el operador lineal no acotado $H_d: \mathcal{D}(H_d) \subset \mathcal{H} \to \mathcal{H}$ sobre el dominio denso $\mathcal{D}(H_d) = C_c^\infty(0,\infty)$ mediante la acción diferencial:
$$H_d \varphi(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad \varphi \in C_c^\infty(0,\infty).$$

---

## 3.2 Diagonalización y Carácter Autoadjunto
A continuación demostramos que la transformada de Mellin en la línea crítica $\mathcal{M}_{1/2}$ implementa la diagonalización espectral completa del generador infinitesimal $H_d$.

### Teorema 3.1 (Equivalencia Unitaria y Autoadjunticidad de $H_d$)
La clausura $\bar{H}_d$ del operador $H_d$ es un operador autoadjunto en $L^2((0,\infty), dx)$ con espectro puramente continuo $\sigma(\bar{H}_d) = \mathbb{R}$. Específicamente, $\mathcal{M}_{1/2} H_d \mathcal{M}_{1/2}^{-1} = M_\gamma$ sobre $\mathcal{M}_{1/2}(\mathcal{D}(H_d))$, donde $M_\gamma$ es el operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Sea $\varphi \in C_c^\infty(0,\infty)$. Aplicando la transformada de Mellin en la línea crítica $\mathcal{M}_{1/2}$:
$$(\mathcal{M}_{1/2} (H_d \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer término de la suma sobre $(0,\infty)$:
$$\int_0^\infty x \varphi'(x) x^{-\frac{1}{2} + i \gamma} \, dx = \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = \left[ \varphi(x) x^{\frac{1}{2} + i \gamma} \right]_0^\infty - \left(\frac{1}{2} + i \gamma\right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Puesto que $\varphi \in C_c^\infty(0,\infty)$, los términos de frontera se anulan idénticamente. Sustituyendo esta expresión en la integral original de $\mathcal{M}_{1/2}(H_d \varphi)$:
$$(\mathcal{M}_{1/2} (H_d \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \left( -i \left( -\left(\frac{1}{2} + i \gamma\right) \right) - \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx$$
$$= \frac{1}{\sqrt{2\pi}} \left( \frac{i}{2} - \gamma - \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$

Por tanto, $\mathcal{M}_{1/2} H_d \mathcal{M}_{1/2}^{-1} = M_\gamma$. Dado que $M_\gamma$ con dominio $\mathcal{D}(M_\gamma) = \{ \psi \in L^2(\mathbb{R}, d\gamma) \mid \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$ es maximalmente autoadjunto y $\mathcal{M}_{1/2}$ es un isomorfismo unitario (Teorema 2.3), se deduce que la clausura $\bar{H}_d$ es autoadjunta con espectro $\sigma(\bar{H}_d) = \mathbb{R}$. ◼