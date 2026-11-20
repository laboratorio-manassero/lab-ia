# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Espectro

## 3.1 El Operador Simétrico de Dilación
Sea $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, dotado del producto escalar estándar $\langle f, g \rangle = \int_0^\infty f(x) \overline{g(x)} \, dx$. Definimos formalmente sobre el dominio denso $\mathcal{D}(D_0) = C_c^\infty(J) \subset \mathcal{H}_0$ el operador diferencial de dilación de primer orden:
$$D_0 f(x) := -\frac{i}{2} \left( x \frac{df}{dx}(x) + \frac{d}{dx}(x f(x)) \right) = -i x \frac{df}{dx}(x) - \frac{i}{2} f(x).$$

### Teorema 3.1 (Autoadjunticidad Esencial y Diagonalización de Mellin)
El operador $D_0$ es esencialmente autoadjunto en $\mathcal{H}_0$. Su clausura $D = \overline{D_0}$ satisface $D = D^*$ y es unitariamente equivalente mediante la transformada de Mellin $\mathcal{M}_{1/2}$ al operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$. En consecuencia, el espectro de $D$ es puramente continuo y coincide con la recta real: $\sigma(D) = \sigma_{ac}(D) = \mathbb{R}$.

#### Demostración
Sean $f, g \in C_c^\infty(J)$. Aplicando integración por partes:
$$\langle D_0 f, g \rangle = \int_0^\infty \left( -i x f'(x) - \frac{i}{2} f(x) \right) \overline{g(x)} \, dx = -i \int_0^\infty x f'(x) \overline{g(x)} \, dx - \frac{i}{2} \langle f, g \rangle.$$
Dado que los términos de frontera se anulan en $0$ y en $\infty$:
$$-i \int_0^\infty f'(x) [x \overline{g(x)}] \, dx = i \int_0^\infty f(x) \frac{d}{dx}[x \overline{g(x)}] \, dx = i \int_0^\infty f(x) \left( \overline{g(x)} + x \overline{g'(x)} \right) \, dx.$$
Reordenando los términos se obtiene:
$$\langle D_0 f, g \rangle = \int_0^\infty f(x) \overline{\left( -i x g'(x) - \frac{i}{2} g(x) \right)} \, dx = \langle f, D_0 g \rangle.$$
Por lo tanto, $D_0$ es simétrico.

Consideremos ahora la transformada unitaria $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ definida en el Capítulo 2. Para $f \in C_c^\infty(J)$:
$$(\mathcal{M}_{1/2} D_0 f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x f'(x) - \frac{i}{2} f(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer sumando:
$$-i \int_0^\infty f'(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty f(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( \frac{i}{2} - \gamma \right) \sqrt{2\pi} (\mathcal{M}_{1/2} f)(\gamma).$$
Sumando la contribución del término restante $-\frac{i}{2} \sqrt{2\pi} (\mathcal{M}_{1/2} f)(\gamma)$, los términos imaginarios se cancelan exactamente:
$$(\mathcal{M}_{1/2} D_0 f)(\gamma) = \gamma (\mathcal{M}_{1/2} f)(\gamma).$$
De este modo, $\mathcal{M}_{1/2} D_0 \mathcal{M}_{1/2}^{-1} = M_\gamma$ sobre el dominio denso $\mathcal{F}(C_c^\infty(\mathbb{R}))$, donde $M_\gamma$ es la multiplicación por $\gamma \in \mathbb{R}$. Puesto que $M_\gamma$ es esencialmente autoadjunto con espectro continuo $\mathbb{R}$, la clausura $D$ es autoadjunta y $\sigma(D) = \mathbb{R}$.

La equivalencia espectral con la variable real $\gamma$ sobre la recta $\operatorname{Re}(s)=\frac{1}{2}$ queda sólidamente establecida. ◼